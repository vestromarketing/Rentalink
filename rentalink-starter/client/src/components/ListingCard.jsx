import React from 'react'
import { Link } from 'react-router-dom'

export default function ListingCard({item}){
  return (
    <Link to={`/listings/${item.id}`} className="card" style={{display:'grid', gridTemplateColumns:'160px 1fr', gap:'1rem'}}>
      <img src={item.photos?.[0] || 'https://picsum.photos/320/240'} alt="" style={{width:'100%', height:120, objectFit:'cover', borderRadius:12}}/>
      <div>
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <h3 style={{margin:'0 0 .2rem'}}>{item.title}</h3>
          {item.availability?.status === 'upcoming' ? (
            <span className="pill">Upcoming · {new Date(item.availability?.date).toLocaleDateString()}</span>
          ) : (
            <span className="pill">Available now</span>
          )}
        </div>
        <div style={{color:'var(--ink-500)'}}>{item.city} · {item.type} · {item.beds} beds</div>
        <div style={{marginTop:'.4rem', fontWeight:700}}>£{item.price}/mo</div>
      </div>
    </Link>
  )
}
