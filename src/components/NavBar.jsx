import {Link} from 'react-router-dom';
import "../css/NavBar.css";


function Navbar(){
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/homepage">Movie App</Link>
        </div>
        <div className="navbar-links">
            <Link to="/homepage" className='nav-link'>Home</Link>
            <Link to="/favorites" className='nav-link'>Favorites</Link>
        </div>
    </nav>
}

export default Navbar;

