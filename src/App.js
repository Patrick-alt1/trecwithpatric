import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapayment from './components/Mpesapayment';
import Navbar from './components/Navbar';
import Cart from './components/cart';
import About from './components/About';


// import react router dom 
import { BrowserRouter,Routes , Route , Link } from 'react-router-dom';

function App() {
  
  return (
    <BrowserRouter>
    <div className="App">
     <Navbar/>

        <Routes>
          <Route path='/Signup' element={<Signup />} />
          <Route path='/Signin' element={<Signin />} />
          <Route path='/Addproducts' element={<Addproducts />} />
          <Route path='/' element={<Getproducts />} />
          <Route path='/makepayment' element={<Mpesapayment/>}/>
          <Route path="/cart" element={<Cart/>} />
          <Route path="/about" element={<About/>}/>
          
        </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
