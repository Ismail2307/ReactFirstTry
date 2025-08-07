
import './css/App.css'
import Favorites from './pages/Favorites';
import Home from './pages/Home'
import Navbar from './components/NavBar';
import {Routes, Route} from 'react-router-dom'

function App() {

  return (
    <div>
      <Navbar></Navbar>
    <main className='main-content'>
      <Routes>
        <Route path='/homepage' element={<Home />}></Route>
        <Route path='/favorites' element={<Favorites />}></Route>
      </Routes>
    </main>
    </div>
  );
}

export default App;
