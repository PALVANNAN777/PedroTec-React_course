import './App.css';
import {BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import { Home } from './Pages/Home';
import { Profile } from './Pages/Profile';
import { Contact } from './Pages/Contact';
import { Navebar } from './Pages/Navebar';
import { useState , createContext} from 'react';

export const AppContext = createContext();

function App() {
  
  const [userName,setUserName] = useState("Palvannan");
  return (
    <div className="App">
      <AppContext.Provider value={{userName , setUserName}}>
      <Router>
        <Navebar/>
        <Routes>
          <Route path="/" element={<Home  />}/>
          <Route path="/profile" element={<Profile />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path='*' element={<h1>404 Error</h1>}/>
        </Routes>
      </Router>
      </AppContext.Provider>
    </div>
  );
}

export default App;
