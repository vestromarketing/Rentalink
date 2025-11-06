import React from 'react'
import { ApiContext } from '../App'

const presets = [
  { name:'Lana Landlord', role:'landlord' },
  { name:'Terry Tenant', role:'tenant' },
  { name:'Pat Professional', role:'professional' },
]

export default function Auth(){
  const { setUser } = React.useContext(ApiContext)
  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <h2>Choose Mock User</h2>
      <div className="grid">
        {presets.map(p => (
          <button key={p.name} className="card" onClick={()=>setUser(p)}>
            <div className="brand-badge">{p.name[0]}</div>
            <div style={{marginTop:'.4rem'}}><b>{p.name}</b></div>
            <div className="pill" style={{marginTop:'.4rem'}}>{p.role}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
