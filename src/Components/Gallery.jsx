import "./Gallery.css";
function Gallery() {
  return (
    <div className="section">
      <h2>Gallery</h2>

      <div className="gallery">
        <img src="https://picsum.photos/300?1" alt="" />
        <img src="https://picsum.photos/300?2" alt="" />
        <img src="https://picsum.photos/300?3" alt="" />
      </div>
    </div>
  );
}

export default Gallery;