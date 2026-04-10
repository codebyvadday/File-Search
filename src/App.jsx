import React, { useState } from "react";

const images = [
  { id: 1,  url: "https://images.unsplash.com/photo-1761839257469-96c78a7c2dd3?w=600&auto=format&fit=crop&q=60" },
  { id: 2,  url: "https://images.unsplash.com/photo-1773318427480-1058e1059f99?w=600&auto=format&fit=crop&q=60" },
  { id: 3,  url: "https://images.unsplash.com/photo-1754410385178-4b40ea0107ef?w=600&auto=format&fit=crop&q=60" },
  { id: 4,  url: "https://images.unsplash.com/photo-1773698709216-873151dc89ae?w=600&auto=format&fit=crop&q=60" },
  { id: 5, url: "https://images.unsplash.com/photo-1773777910397-2162b3ec2809?w=600&auto=format&fit=crop&q=60" },
  { id: 6, url: "https://images.unsplash.com/photo-1773802545353-a37a300323f1?w=600&auto=format&fit=crop&q=60" },
];


function FilesSearch() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Image Gallery</h1>

      {/* Main Preview Section */}
      <div className="preview-section">
        {selectedImage ? (
          <div className="fade-in">
            <h2 className="image-name">{selectedImage.name}</h2>
            <img
              src={selectedImage.url}
              alt={selectedImage.name}
              className="main-image"
            />
          </div>
        ) : (
          <div className="placeholder">
            <p>Click an image below to view details</p>
          </div>
        )}
      </div>

      {/* Thumbnails Grid */}
      <div className="thumbnails-grid">
        {images.map((img) => (
          <div 
            key={img.id} 
            className={`thumbnail-wrapper ${selectedImage?.id === img.id ? 'active' : ''}`}
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img.url}
              alt={img.name}
              className="thumbnail-img"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default FilesSearch;