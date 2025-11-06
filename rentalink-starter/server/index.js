import express from 'express'
import cors from 'cors'
import fs from 'fs'
import { v4 as uuid } from 'uuid'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000

// Load seed data
const load = (p)=> JSON.parse(fs.readFileSync(new URL('./data/'+p, import.meta.url)))
let listings = load('listings.json')
let professionals = load('professionals.json')
let reviews = load('reviews.json')

// Helpers
const filterListings = (q)=>{
  let res = [...listings]
  if(q.q){ const s=q.q.toLowerCase(); res = res.filter(x=> (x.city+x.title).toLowerCase().includes(s)) }
  if(q.type){ res = res.filter(x=> x.type===q.type) }
  if(q.beds){ res = res.filter(x=> x.beds >= +q.beds) }
  if(q.max){ res = res.filter(x=> x.price <= +q.max) }
  if(q.upcoming==='true'){ res = res.filter(x=> x.availability?.status==='upcoming') }
  return res
}

// Routes
app.get('/api/health', (req,res)=> res.json({ok:true}))

app.get('/api/listings', (req,res)=>{
  const { owner } = req.query
  if(owner==='me'){ // demo landlord view: first three
    return res.json(listings.slice(0,3))
  }
  const items = filterListings(req.query)
  res.json(items)
})

app.get('/api/listings/:id', (req,res)=>{
  const it = listings.find(x=> x.id === req.params.id)
  if(!it) return res.status(404).json({error:'not found'})
  res.json(it)
})

app.post('/api/listings', (req,res)=>{
  const body = req.body || {}
  const it = {
    id: uuid(),
    title: body.title || 'Untitled',
    city: body.city || 'Unknown',
    type: body.type || 'Apartment',
    beds: +body.beds || 1,
    price: +body.price || 1000,
    description: body.description || 'Newly listed property.',
    availability: body.availability || {status:'available_now'},
    photos: body.photos || []
  }
  listings.unshift(it)
  res.json({ok:true, item:it})
})

app.post('/api/screening', (req,res)=>{
  const { income=0, rent=0, creditScore=600, reliability=0.5 } = req.body || {}
  const ratio = rent ? income / rent : 0
  let score = (ratio*50) + ((creditScore-300)/550*40) + (reliability*10)
  score = Math.max(0, Math.min(100, Math.round(score)))
  const band = score >= 75 ? 'low' : score >= 55 ? 'medium' : 'high'
  const reason = band==='low' ? 'Strong affordability and credit' : band==='medium' ? 'Borderline affordability or credit' : 'Elevated risk: low affordability/credit'
  res.json({ score, band, reason })
})

app.post('/api/match', (req,res)=>{
  const { budget=1500, city='', type='', reliability=0.5 } = req.body || {}
  const scored = listings.map(l => {
    const priceFit = Math.max(0, 1 - (Math.max(0, l.price - budget) / Math.max(l.price, budget)))
    const cityFit = city ? (l.city.toLowerCase()===city.toLowerCase()?1:0.6) : 0.8
    const typeFit = type ? (l.type===type?1:0.7) : 0.85
    const reliabilityFit = reliability >= .7 ? (l.availability.status==='upcoming'?0.9:1) : 0.8
    const matchScore = (priceFit*.45) + (cityFit*.2) + (typeFit*.2) + (reliabilityFit*.15)
    return { ...l, matchScore }
  }).sort((a,b)=> b.matchScore - a.matchScore).slice(0,12)
  res.json({ results: scored })
})

app.get('/api/reviews', (req,res)=> res.json(reviews))
app.post('/api/reviews', (req,res)=>{
  const r = { id: uuid(), ...req.body, createdAt: new Date().toISOString() }
  reviews.unshift(r); res.json({ok:true, item:r})
})

app.get('/api/professionals', (req,res)=> res.json(professionals))

app.listen(PORT, ()=> console.log('Rentalink API on http://localhost:'+PORT))
