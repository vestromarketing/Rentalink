import React from 'react'
import { ApiContext } from '../App'

export default function DashboardLandlord(){
  const { api } = React.useContext(ApiContext)
  const [listings, setListings] = React.useState([])
  const [form, setForm] = React.useState({ title:'', city:'', type:'Apartment', beds:2, price:1500, availability:'available_now' })
  const load = ()=> fetch(`${api}/api/listings?owner=me`).then(r=>r.json()).then(setListings)
  React.useEffect(load, [api])

  const submit = async(e)=>{
    e.preventDefault()
    const payload = {
      ...form,
      availability: form.availability==='upcoming' ? {status:'upcoming', date:new Date(Date.now()+1000*60*60*24*14)} : {status:'available_now'}
    }
    await fetch(`${api}/api/listings`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
    setForm({ title:'', city:'', type:'Apartment', beds:2, price:1500, availability:'available_now' })
    load()
  }

  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <h2>Landlord Dashboard</h2>
      <form className="card" onSubmit={submit} style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'.6rem'}}>
        <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})}/>
        <input className="input" placeholder="City" value={form.city} onChange={e=>setForm({...form, city:e.target.value})}/>
        <select className="input" value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
          <option>Apartment</option><option>House</option><option>Studio</option>
        </select>
        <input className="input" placeholder="Beds" value={form.beds} onChange={e=>setForm({...form, beds:e.target.value})}/>
        <input className="input" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price:e.target.value})}/>
        <select className="input" value={form.availability} onChange={e=>setForm({...form, availability:e.target.value})}>
          <option value="available_now">Available now</option>
          <option value="upcoming">Upcoming</option>
        </select>
        <button className="btn" type="submit" style={{gridColumn:'span 3'}}>Create Listing</button>
      </form>

      <h3>My Listings</h3>
      <div className="grid">
        {listings.map(it => (
          <div key={it.id} className="card">
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <b>{it.title}</b>
              <span className="pill">{it.availability?.status === 'upcoming' ? 'Upcoming' : 'Available'}</span>
            </div>
            <div style={{color:'var(--ink-500)'}}>{it.city} • £{it.price}/mo • {it.beds} beds</div>
          </div>
        ))}
      </div>
    </div>
  )
}
