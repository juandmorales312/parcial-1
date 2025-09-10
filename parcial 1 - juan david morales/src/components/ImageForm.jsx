import React, { useState } from 'react'
import { saveImages, loadImages } from '../utils/storage.js'

export default function ImageForm(){
  const [title, setTitle] = useState('')
  const [id, setId] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    const idText = String(id ?? '').trim()
    const titleText = String(title ?? '').trim()

    if(!titleText){ alert('El campo Title es obligatorio'); return }
    if(!idText){ alert('El campo ID es obligatorio'); return }
    const imageId = Number(idText)
    if(!Number.isFinite(imageId) || imageId <= 0){ alert('El ID debe ser un número positivo'); return }

    const url = `https://picsum.photos/id/${imageId}/200/300`
    const next = [...loadImages(), { id: imageId, title: titleText, url }]
    saveImages(next)
    location.reload()
  }

  return (
    <div className="card">
      <h3>Agregar imagen</h3>
      <form onSubmit={handleSubmit}>
        <label className="small">Title</label>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ej: Mountain" />
        <label className="small">ID (número)</label>
        <input className="input" value={id} onChange={e=>setId(e.target.value)} placeholder="Ej: 10" inputMode="numeric" />
        <button className="btn" type="submit" style={{marginTop:8}}>Add</button>
      </form>
    </div>
  )
}
