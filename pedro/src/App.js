import './App.css';
import {BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import { Home } from './Pages/Home';
import { Menu } from './Pages/Menu';
import { Contact } from './Pages/Contact';
import { Navebar } from './Pages/Navebar';

function App() {
  return (
    <div className="App">
      <Router>
        <Navebar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path='*' element={<h1>404 Error</h1>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
