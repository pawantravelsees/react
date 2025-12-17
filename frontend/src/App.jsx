import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Hotel from './pages/Hotel';
import Layout from './Layout';
import Bus from './pages/Bus';
import Cab from './pages/Cab';
import Package from './pages/Package';
import Offers from './pages/Offers';
import Visa from './pages/Visa';
import Flight from './pages/Flight';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />} >
          <Route path='/' element={<Home />} />
          <Route path='/flight' element={<Flight />} />
          <Route path='/hotel' element={<Hotel />} />
          <Route path='/bus' element={<Bus />} />
          <Route path='/cab' element={<Cab />} />
          <Route path='/package' element={<Package />} />
          <Route path='/offer' element={<Offers />} />
          <Route path='/visa' element={<Visa />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}



export default App
