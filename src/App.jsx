import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Home from './components/Home';
import Ejercicio1 from './components/Ejercicio1p';
//import Ejercicio2 from './components/Ejercicio2';
import Ejercicio2 from './components/Ejercicio2p';
import Ejercicio3 from './components/Ejercicio3p';
//import Ejercicio4 from './components/Ejercicio4';
//import Ejercicio4 from './components/Ejercicio4p';
import Ejercicio4 from './components/Ejercicio4b';
import Ejercicio5 from './components/Ejercicio5';
import Ejercicio6 from './components/Ejercicio6';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ejercicio1" element={<Ejercicio1 />} />
          <Route path="ejercicio2" element={<Ejercicio2 />} />
          <Route path="ejercicio3" element={<Ejercicio3 />} />
          <Route path="ejercicio4" element={<Ejercicio4 />} />
          <Route path="ejercicio4" element={<Ejercicio4 />} />
          <Route path="ejercicio5" element={<Ejercicio5 />} />
          <Route path="ejercicio6" element={<Ejercicio6 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
