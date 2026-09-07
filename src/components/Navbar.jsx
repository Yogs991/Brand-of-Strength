import {Link} from 'react-router'

const Navbar = ()=>{
    return(
        <nav className="navbar">
            <div className="navbar-left">
                <img src="/images/logo.png" alt="logo" />
            </div>
            <div className="navbar-right">
                <Link to="/" className='nav-btn'>Home</Link>
                <Link to="/about-me" className="nav-btn">About Me</Link>
                <Link to="/Shop" className="nav-btn">Shop</Link>
                <Link to="/contact" className="nav-btn">Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar;