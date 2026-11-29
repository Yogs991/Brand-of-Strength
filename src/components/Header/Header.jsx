import {Link} from 'react-router'
import styles from './Header.module.css'
import {useLanguage} from '../../context/useLanguage.js';

const Navbar = ()=>{
    
    const {lang, setLang, t} = useLanguage();

    return(
        <header className={styles.header}>
            <nav className={styles.navbar}>
                <div className={styles.navbarLeft}>
                    <Link href="/">
                        <img src="/images/logo.png" alt="logo" />
                    </Link>
                </div>
                <div className={styles.navbarRight}>
                    <Link to="/" className={styles.navBtn}>{t('navHome')}</Link>
                    <Link to="/about-me" className={styles.navBtn}>{t('navAbout')}</Link>
                    <Link to="/contact" className={styles.navBtn}>{t('navContact')}</Link>

                    <select
                        className={styles.langSelect}
                        value={lang}
                        onChange={(e)=> setLang(e.target.value)}
                        aria-label='Language'
                    >
                        <option value="en">EN</option>
                        <option value="el">ΕΛ</option>
                    </select>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;