import React from 'react'
import { ApiContext } from '../App'
export default function Professionals(){
  const { api } = React.useContext(ApiContext)
  const [rows, setRows] = React.useState([])
  React.useEffect(()=>{ fetch(`${api}/api/professionals`).then(r=>r.json()).then(setRows) },[api])
  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <h2>Local Professionals</h2>
      <div className="grid">
        {rows.map(p => (
          <div className="card" key={p.id} style={{display:'grid', gridTemplateColumns:'60px 1fr auto', gap:'.6rem', alignItems:'center'}}>
            <div className="brand-badge">{p.name[0]}</div>
            <div>
              <b>{p.name}</b>
              <div style={{color:'var(--ink-500)'}}>{p.type} • {p.city}</div>
            </div>
            <button className="btn ghost">Request Quote</button>
          </div>
        ))}
      </div>
    </div>
  )
}
