import React from 'react'
export default function SearchBar({filters, setFilters}){
  return (
    <div className="card" style={{display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr auto', gap:'.6rem', alignItems:'center'}}>
      <input className="input" placeholder="Search city or area" value={filters.q||''} onChange={e=>setFilters({...filters, q:e.target.value})}/>
      <select className="input" value={filters.type||''} onChange={e=>setFilters({...filters, type:e.target.value})}>
        <option value="">Any type</option>
        <option>Apartment</option>
        <option>House</option>
        <option>Studio</option>
      </select>
      <input className="input" placeholder="Max budget" value={filters.max||''} onChange={e=>setFilters({...filters, max:e.target.value})}/>
      <select className="input" value={filters.beds||''} onChange={e=>setFilters({...filters, beds:e.target.value})}>
        <option value="">Any beds</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
      </select>
      <label style={{display:'flex', alignItems:'center', gap:'.4rem'}}>
        <input type="checkbox" checked={!!filters.upcoming} onChange={e=>setFilters({...filters, upcoming:e.target.checked})}/> Upcoming
      </label>
    </div>
  )
}
