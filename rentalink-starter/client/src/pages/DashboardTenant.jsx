import React from 'react'
import { ApiContext } from '../App'

export default function DashboardTenant(){
  const { api } = React.useContext(ApiContext)
  const [matches, setMatches] = React.useState([])
  const [prefs, setPrefs] = React.useState({ budget:1600, city:'', type:'', reliability:0.6 })
  const runMatch = async()=>{
    const res = await fetch(`${api}/api/match`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(prefs)}).then(r=>r.json())
    setMatches(res.results || [])
  }
  React.useEffect(()=>{ runMatch() },[]) // initial
  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <h2>Tenant Dashboard</h2>
      <div className="card" style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'.6rem'}}>
        <input className="input" placeholder="City (optional)" value={prefs.city} onChange={e=>setPrefs({...prefs, city:e.target.value})}/>
        <select className="input" value={prefs.type} onChange={e=>setPrefs({...prefs, type:e.target.value})}>
          <option value="">Any type</option><option>Apartment</option><option>House</option><option>Studio</option>
        </select>
        <input className="input" placeholder="Budget" value={prefs.budget} onChange={e=>setPrefs({...prefs, budget:+e.target.value})}/>
        <input className="input" placeholder="Reliability (0–1)" value={prefs.reliability} onChange={e=>setPrefs({...prefs, reliability:+e.target.value})}/>
        <button className="btn" onClick={runMatch} style={{gridColumn:'span 4'}}>Get Smart Matches</button>
      </div>

      <div className="grid" style={{marginTop:'1rem'}}>
        {matches.map(m => (
          <div className="card" key={m.id}>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <b>{m.title}</b>
              <span className="pill">Match {Math.round(m.matchScore*100)}%</span>
            </div>
            <div style={{color:'var(--ink-500)'}}>{m.city} • £{m.price}/mo • {m.beds} beds • {m.type}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
