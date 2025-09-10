import React from 'react'
import { saveImages, loadImages, clearImages } from '../utils/storage.js'

export default function ImageList({ images = [] }){
  function removeAt(index){
    const data = loadImages()
    data.splice(index, 1)
    saveImages(data)
    location.reload()
  }
  function removeAll(){
    if(confirm('¿Eliminar TODAS las imágenes?')){
      clearImages()
      location.reload()
    }
  }

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>Lista de imágenes</h3>
        <button className="btn" onClick={removeAll} disabled={images.length===0}>Eliminar todas</button>
      </div>
      {images.length === 0
        ? <p className="small">No hay imágenes para mostrar.</p>
        : <div className="imgGrid">
            {images.map((img, i) => (
              <div key={img.id + '-' + img.title} className="imgCard">
                <img src={img.url} alt={img.title} loading="lazy" />
                <div className="small">#{img.id} — {img.title}</div>
                <button className="btn" onClick={()=>removeAt(i)} style={{marginTop:6}}>Eliminar</button>
              </div>
            ))}
          </div>
      }
    </div>
  )
}
