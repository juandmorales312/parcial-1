import React, { useState } from 'react'

export default function SearchBar(){
  const params = new URLSearchParams(location.search)
  const initial = params.get('q') ?? ''
  const [q, setQ] = useState(initial)

  function handleChange(e){
    const value = e.target.value
    setQ(value)
    const url = new URL(location.href)
    if(value) url.searchParams.set('q', value)
    else url.searchParams.delete('q')
    history.replaceState(null, '', url.toString())
    location.reload()
  }

  return (
    <div className="card">
      <h3>Buscar por título</h3>
      <input className="input" placeholder="Escribe un título para filtrar…"
             value={q} onChange={handleChange} aria-label="Buscar por título"/>
    </div>
  )
}
