import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import DashboardLandlord from './pages/DashboardLandlord'
import DashboardTenant from './pages/DashboardTenant'
import Professionals from './pages/Professionals'
import Auth from './pages/Auth'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export const ApiContext = React.createContext({ api: API_URL, user: null, setUser: () => {} })

function Nav() {
  const { user } = React.useContext(ApiContext)
  return (
    <nav>
      <div className="container navwrap">
        <div className="brand">
          <span className="brand-badge">R</span>
          <Link to="/">Rentalink</Link>
        </div>
        <div style={{display:'flex', gap:'.8rem', alignItems:'center'}}>
          <Link to="/listings">Listings</Link>
          <Link to="/professionals">Professionals</Link>
          {user?.role === 'landlord' && <Link to="/landlord">Landlord</Link>}
          {user?.role === 'tenant' && <Link to="/tenant">Tenant</Link>}
          <Link to="/auth" className="btn ghost">{user ? `Hi, ${user.name}` : 'Sign in'}</Link>
        </div>
      </div>
    </nav>
  )
}

export default function App(){
  const [user, setUser] = React.useState(null)
  const ctx = React.useMemo(()=>({ api: API_URL, user, setUser }),[user])
  return (
    <ApiContext.Provider value={ctx}>
      <Nav />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/listings" element={<Listings/>} />
        <Route path="/listings/:id" element={<ListingDetail/>} />
        <Route path="/landlord" element={<DashboardLandlord/>} />
        <Route path="/tenant" element={<DashboardTenant/>} />
        <Route path="/professionals" element={<Professionals/>} />
        <Route path="/auth" element={<Auth/>} />
      </Routes>
      <footer>
        <div className="container">
          <div>© 2025 Rentalink • Smarter renting: predict • connect • automate</div>
        </div>
      </footer>
    </ApiContext.Provider>
  )
}
