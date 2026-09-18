import {Link} from 'react-router'
import styles from './Header.module.css'

const Navbar = ()=>{
    return(
        <header className={styles.header}>
            <nav className={styles.navbar}>
                <div className={styles.navbarLeft}>
                    <img src="/images/logo.png" alt="logo" />
                </div>
                <div className={styles.navbarRight}>
                    <Link to="/" className={styles.navBtn}>Home</Link>
                    <Link to="/about-me" className={styles.navBtn}>About Me</Link>
                    <Link to="/shop" className={styles.navBtn}>Shop</Link>
                    <Link to="/contact" className={styles.navBtn}>Contact</Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;