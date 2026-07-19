import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppData, ControlStatus, EvidenceStatus, PoamStatus } from '../types'
import { buildSeedData } from '../data/seed'

const STORAGE_KEY = 'arto-demo-data-v2'

interface StoreValue {
  data: AppData
  systemId: string
  setSystemId: (id: string) => void
  setControlStatus: (systemId: string, controlId: string, status: ControlStatus) => void
  setEvidenceStatus: (evidenceId: string, status: EvidenceStatus) => void
  setPoamStatus: (poamId: string, status: PoamStatus) => void
  resetDemoData: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

function loadInitial(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AppData
      if (
        parsed.systems &&
        parsed.controls &&
        parsed.evidence &&
        parsed.poams &&
        parsed.burndown
      ) {
        return parsed
      }
    }
  } catch {
    // fall through to pristine seed data
  }
  return buildSeedData()
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(loadInitial)
  const [systemId, setSystemId] = useState<string>('mmss')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // storage unavailable (private mode, quota) — demo continues in memory
    }
  }, [data])

  const setControlStatus = useCallback(
    (sysId: string, controlId: string, status: ControlStatus) => {
      setData((d) => ({
        ...d,
        controls: d.controls.map((c) =>
          c.systemId === sysId && c.id === controlId ? { ...c, status } : c,
        ),
      }))
    },
    [],
  )

  const setEvidenceStatus = useCallback((evidenceId: string, status: EvidenceStatus) => {
    setData((d) => ({
      ...d,
      evidence: d.evidence.map((e) => (e.id === evidenceId ? { ...e, status } : e)),
    }))
  }, [])

  const setPoamStatus = useCallback((poamId: string, status: PoamStatus) => {
    setData((d) => ({
      ...d,
      poams: d.poams.map((p) => (p.id === poamId ? { ...p, status } : p)),
    }))
  }, [])

  const resetDemoData = useCallback(() => {
    setData(buildSeedData())
  }, [])

  const value = useMemo(
    () => ({
      data,
      systemId,
      setSystemId,
      setControlStatus,
      setEvidenceStatus,
      setPoamStatus,
      resetDemoData,
    }),
    [data, systemId, setControlStatus, setEvidenceStatus, setPoamStatus, resetDemoData],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
