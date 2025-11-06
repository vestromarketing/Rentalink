import React from 'react'
import Hero from '../components/Hero'
import { Link } from 'react-router-dom'
export default function Home(){
  return (
    <div className="container">
      <Hero onSearch={()=>{}}/>
      <section className="grid grid-3">
        {[
          {t:'Pre‑Void Listings', d:'See homes before they’re empty and reserve early.'},
          {t:'Automated Screening', d:'Instant affordability & ID checks — fair and fast.'},
          {t:'AI Matchmaking', d:'Get smart matches based on budget & lifestyle.'},
        ].map((f,i)=>(
          <div className="card" key={i}>
            <div className="pill">{f.t}</div>
            <p style={{color:'var(--ink-500)'}}>{f.d}</p>
            <Link to="/listings" className="btn ghost">Explore</Link>
          </div>
        ))}
      </section>
    </div>
  )
}
