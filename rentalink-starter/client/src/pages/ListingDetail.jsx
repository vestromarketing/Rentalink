import React from 'react'
import { useParams } from 'react-router-dom'
import { ApiContext } from '../App'

export default function ListingDetail(){
  const { id } = useParams()
  const { api, user } = React.useContext(ApiContext)
  const [item, setItem] = React.useState(null)
  const [screen, setScreen] = React.useState(null)
  React.useEffect(()=>{
    fetch(`${api}/api/listings/`+id).then(r=>r.json()).then(setItem)
  },[id, api])

  const doApply = async()=>{
    const payload = {
      income: 3500, rent: item.price, creditScore: 690, reliability: 0.7
    }
    const res = await fetch(`${api}/api/screening`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)}).then(r=>r.json())
    setScreen(res)
    alert(`Application submitted! Screening: ${res.band.toUpperCase()} risk`)
  }

  if(!item) return <div className="container" style={{padding:'1.2rem 0'}}>Loading…</div>
  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <div className="card">
        <img alt="" src={item.photos?.[0] || 'https://picsum.photos/800/420'} style={{width:'100%', height:320, objectFit:'cover', borderRadius:12}}/>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'.6rem'}}>
          <div>
            <h2 style={{margin:'0'}}>{item.title}</h2>
            <div style={{color:'var(--ink-500)'}}>{item.city} • {item.type} • {item.beds} beds</div>
          </div>
          <div>
            <div style={{fontSize:'1.4rem', fontWeight:800}}>£{item.price}/mo</div>
            <div className="pill">{item.availability?.status === 'upcoming' ? ('Upcoming • '+ new Date(item.availability?.date).toLocaleDateString()) : 'Available now'}</div>
          </div>
        </div>
        <p style={{marginTop:'.6rem'}}>{item.description}</p>
        <div style={{display:'flex', gap:'.6rem'}}>
          <button className="btn" onClick={doApply}>Apply & Instant Check</button>
          <button className="btn ghost">Reserve Viewing</button>
        </div>
        {screen && <div className="card" style={{marginTop:'1rem'}}>
          <b>Automated Screening</b><br/>
          Band: {screen.band.toUpperCase()} • Score: {screen.score} • Reason: {screen.reason}
        </div>}
      </div>
    </div>
  )
}
