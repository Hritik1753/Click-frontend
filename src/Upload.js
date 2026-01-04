import React, { useState, useRef} from "react";
import "./Upload.css";

const Upload = ({ onUploadSuccess }) => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const uploadImage = async () => {
    if (!image) return alert("Select an image");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", "upload");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dd8bphulv/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    console.log("Uploaded:", data.secure_url);
    setLoading(false);
    setImage(null);
    fileInputRef.current.value = "";
    
    onUploadSuccess?.();
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h2 className="upload-title">Upload Image</h2>

        <label className="file-box">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <span>
            {image ? image.name : "Click to choose an image"}
          </span>
        </label>

        <button
          className="upload-btn"
          onClick={uploadImage}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
};

export default Upload;
