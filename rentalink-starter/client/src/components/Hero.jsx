import React from 'react'
export default function Hero({ onSearch }){
  return (
    <section style={{padding:'3rem 0'}}>
      <div className="container card" style={{background:'linear-gradient(180deg, #fff, var(--blue-50))'}}>
        <div style={{display:'grid', gridTemplateColumns:'1.2fr .8fr', gap:'1rem', alignItems:'center'}}>
          <div>
            <div className="pill">AI‑powered rental network</div>
            <h1 style={{margin:'10px 0 6px'}}>Find your next home sooner</h1>
            <p style={{color:'var(--ink-500)'}}>Pre‑void listings, instant screening, and smart matches — all in one place.</p>
            <div style={{display:'flex', gap:'.6rem', marginTop:'1rem'}}>
              <button className="btn" onClick={()=>onSearch?.()}>Start exploring</button>
              <a className="btn ghost" href="https://example.com">How it works</a>
            </div>
          </div>
          <div className="card" style={{background:'#fff'}}>
            <div style={{display:'grid', gap:'.6rem'}}>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'.6rem'}}>
                <input className="input" placeholder="City or area"/>
                <select className="input"><option>Any type</option><option>Apartment</option><option>House</option></select>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'.6rem'}}>
                <input className="input" placeholder="Budget (max)"/>
                <select className="input"><option>Any beds</option><option>1+</option><option>2+</option><option>3+</option></select>
              </div>
              <button className="btn">Search Listings</button>
              <div style={{fontSize:'.85rem', color:'var(--ink-500)'}}>Tip: try the **Upcoming** toggle to see pre‑void homes.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
