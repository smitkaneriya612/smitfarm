import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import OurFarm from "./pages/OurFarm";
import CottonVarieties from "./pages/CottonVarieties";
import FarmingProcess from "./pages/FarmingProcess";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";


function App(){

return(
<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/farm" element={<OurFarm/>}/>

<Route path="/cotton" element={<CottonVarieties/>}/>

<Route path="/process" element={<FarmingProcess/>}/>

<Route path="/gallery" element={<Gallery/>}/>

<Route path="/contact" element={<Contact/>}/>

</Routes>

</BrowserRouter>
)

}

export default App;