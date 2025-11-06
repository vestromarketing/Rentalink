import React from 'react'
import { ApiContext } from '../App'
import SearchBar from '../components/SearchBar'
import ListingCard from '../components/ListingCard'

export default function Listings(){
  const { api } = React.useContext(ApiContext)
  const [filters, setFilters] = React.useState({})
  const [items, setItems] = React.useState([])
  React.useEffect(()=>{
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k,v])=>{ if(v) params.set(k, v) })
    fetch(`${api}/api/listings?`+params.toString()).then(r=>r.json()).then(setItems)
  },[filters, api])
  return (
    <div className="container" style={{padding:'1.2rem 0'}}>
      <SearchBar filters={filters} setFilters={setFilters}/>
      <div className="grid" style={{marginTop:'1rem'}}>
        {items.map(it => <ListingCard key={it.id} item={it}/>)}
      </div>
    </div>
  )
}
