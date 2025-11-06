import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductCards from './components/ProductCards';
import ProductinRows from './components/ProductinRows';
import NavSectioon from './components/NavSectioon';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<NavSectioon />}>

          <Route path='/product-card' element={<ProductCards />}/>
          <Route path='/product-rows' element={<ProductinRows />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
