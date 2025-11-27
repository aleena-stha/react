import React, { useState, useEffect } from 'react'
import'./Image.css'

const Image = () => {
  const [images, setImages] = useState([])

  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=1&limit=50")
      .then(response => response.json())
      .then(data => setImages(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div>
      <h1>Images</h1>
      {images.length === 0 ? (
        <p>Loading images...</p>
      ) : (
        <ul>
          {images.map((img) => (
            <li key={img.id}>
              <p>{img.author}</p>
              <img 
                src={img.download_url} 
                alt={img.author} 
                width="200" 
                style={{ borderRadius: "10px" }}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Image
