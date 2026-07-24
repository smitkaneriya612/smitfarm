import "./OurFarm.css";

function OurFarm() {
  return (
    <div className="farm">

      <h1>Our Farm</h1>

      <p>
        SmitFarm has been cultivating premium cotton for many years. Our fields
        are maintained using advanced irrigation systems and eco-friendly
        farming methods.
      </p>

      <div className="farm-cards">

        <div className="card">
          <h2>100+</h2>
          <p>Acres of Cotton Farming</p>
        </div>

        <div className="card">
          <h2>15+</h2>
          <p>Years Experience</p>
        </div>

        <div className="card">
          <h2>500+</h2>
          <p>Happy Customers</p>
        </div>

      </div>

    </div>
  );
}

export default OurFarm;