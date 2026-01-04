import React, { useEffect, useState} from "react";
import "./Gallery.css";

const Gallery = ({ refresh , isAdmin}) => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchImages = () => {
    fetch("http://localhost:5000/api/images")
      .then((res) => res.json())
      .then((data) => {
        setImages(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchImages();
  }, [refresh]);

  const deleteImage = async (public_id) => {
    if (!window.confirm("Delete this image?")) return;

    await fetch(`http://localhost:5000/api/images/${public_id}`, {
      method: "DELETE",
    });

    setImages((prev) => prev.filter((img) => img.public_id !== public_id));
  };

  const downloadImage = async (url, public_id) => {
    const response = await fetch(url);
    const blob = await response.blob();

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = public_id;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  if (loading) {
    return <h3 className="loading">Loading images...</h3>;
  }
  

  return (
    <div className="gallery-container">
      <h2 className="title">My Image Gallery</h2>

      <div className="gallery-grid">
        {images.map((img) => (
          <div className="card" key={img.public_id}>
            <img
              src={img.secure_url}
              alt=""
              className="card-img"
              onClick={() => setSelectedImage(img.secure_url)}
            />
            <div className="download">
              {isAdmin && (
                <button
                  className="delete-btn"
                  onClick={() => deleteImage(img.public_id)}
                >
                  delete
                </button>
              )}

              <button
                className="download-btn"
                onClick={() => downloadImage(img.secure_url, img.public_id)}
                title="Download"
              >
                ⬇
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* IMAGE MODAL */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <span className="close">&times;</span>
          <img src={selectedImage} alt="Full view" className="modal-img" />
        </div>
      )}
    </div>
  );
};

export default Gallery;
