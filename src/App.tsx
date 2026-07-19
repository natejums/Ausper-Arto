import { useEffect, useState } from 'react'
import { StoreProvider, useStore } from './state/store'
import { Logo } from './components/Logo'
import { Dashboard } from './views/Dashboard'
import { Systems } from './views/Systems'
import { Controls } from './views/Controls'
import { EvidenceView } from './views/EvidenceView'
import { Poams } from './views/Poams'
import { Reports } from './views/Reports'

type Route = 'dashboard' | 'systems' | 'controls' | 'evidence' | 'poams' | 'reports'

const ROUTES: { id: Route; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'systems', label: 'Systems' },
  { id: 'controls', label: 'Controls' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'poams', label: 'POA&M' },
  { id: 'reports', label: 'Reports' },
]

const TITLES: Record<Route, string> = {
  dashboard: 'Readiness Dashboard',
  systems: 'Systems Inventory',
  controls: 'Control Tracker',
  evidence: 'Evidence Manager',
  poams: 'POA&M Tracker',
  reports: 'Readiness Report',
}

function parseRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return (ROUTES.find((r) => r.id === hash)?.id ?? 'dashboard') as Route
}

function Shell() {
  const { data, systemId, setSystemId, resetDemoData } = useStore()
  const [route, setRoute] = useState<Route>(parseRoute)

  useEffect(() => {
    const onHash = () => setRoute(parseRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (r: Route) => {
    window.location.hash = `/${r}`
  }

  const showSystemPicker = route !== 'systems'

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="brand">
          <Logo size={40} />
          <div>
            <div className="brand-name">Arto</div>
            <div className="brand-sub">by Ausper</div>
          </div>
        </div>
        <div className="nav">
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`nav-item${route === r.id ? ' active' : ''}`}
              onClick={() => navigate(r.id)}
              aria-current={route === r.id ? 'page' : undefined}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="sidebar-foot">
          ATO/RMF Readiness Accelerator
          <br />
          Demonstration build — sample data only
        </div>
      </nav>

      <main className="main">
        <div className="topbar">
          <div>
            <div className="kicker">ATO/RMF Readiness</div>
            <h1 className="page-title">{TITLES[route]}</h1>
          </div>
          <div className="topbar-controls">
            <span className="demo-chip">Demo data</span>
            {showSystemPicker ? (
              <select
                className="select"
                value={systemId}
                onChange={(e) => setSystemId(e.target.value)}
                aria-label="Select system"
              >
                {data.systems.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.acronym} — {s.name}
                  </option>
                ))}
              </select>
            ) : null}
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (window.confirm('Reset all demo data to its original state?')) {
                  resetDemoData()
                }
              }}
            >
              Reset demo
            </button>
          </div>
        </div>

        {route === 'dashboard' ? <Dashboard /> : null}
        {route === 'systems' ? (
          <Systems
            onOpenSystem={(id) => {
              setSystemId(id)
              navigate('dashboard')
            }}
          />
        ) : null}
        {route === 'controls' ? <Controls /> : null}
        {route === 'evidence' ? <EvidenceView /> : null}
        {route === 'poams' ? <Poams /> : null}
        {route === 'reports' ? <Reports /> : null}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
