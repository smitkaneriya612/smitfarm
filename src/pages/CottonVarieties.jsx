import "./CottonVarieties.css";

function CottonVarieties() {
  return (
    <div className="products">

      <h1>Our Cotton Varieties</h1>

      <div className="product-container">

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=500"
            alt="Raw Cotton"
          />
          <h2>Raw Cotton</h2>
          <p>High-quality cotton for textile industries.</p>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=500"
            alt="Organic Cotton"
          />
          <h2>Organic Cotton</h2>
          <p>Chemical-free cotton production.</p>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500"
            alt="Cotton Seeds"
          />
          <h2>Cotton Seeds</h2>
          <p>Premium-quality cotton seeds.</p>
        </div>

      </div>

    </div>
  );
}

export default CottonVarieties;