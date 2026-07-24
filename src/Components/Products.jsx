import "./Products.css";

function Products() {
  return (
    <div className="products">
      <h2>Our Cotton Products</h2>

      <div className="cards">

        <div className="card">
          <h3>Raw Cotton</h3>
          <p>Premium quality cotton for textile industries.</p>
        </div>

        <div className="card">
          <h3>Cotton Seeds</h3>
          <p>Healthy seeds for farming.</p>
        </div>

        <div className="card">
          <h3>Organic Cotton</h3>
          <p>Eco-friendly organic cotton production.</p>
        </div>

      </div>
    </div>
  );
}

export default Products;