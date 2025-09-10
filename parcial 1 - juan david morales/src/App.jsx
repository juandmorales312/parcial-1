import React, { useMemo } from 'react'
import ImageForm from './components/ImageForm.jsx'
import SearchBar from './components/SearchBar.jsx'
import ImageList from './components/ImageList.jsx'
import { loadImages } from './utils/storage.js'

export default function App(){
  const all = loadImages()
  const params = new URLSearchParams(location.search)
  const q = params.get('q')?.toLowerCase().trim() ?? ''
  const images = useMemo(() => {
    if(!q) return all
    return all.filter(i => i.title.toLowerCase().includes(q))
  }, [q, all])

  return (
    <div className="container">
      <header className="header">
        <h2>Parcial 1 • Estructuras de Datos II</h2>
      </header>

      <div className="grid">
        <ImageForm />
        <SearchBar />
        <ImageList images={images} />
      </div>
    </div>
  )
}
