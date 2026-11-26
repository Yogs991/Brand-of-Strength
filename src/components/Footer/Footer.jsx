import styles from './Footer.module.css'

const Footer = ()=>{
    return(
        <footer>
            <div className={styles.contentContainer}>
                <div className={styles.footerLogo}>
                    <a href="/">
                        <img src="/images/logo.png" alt="logo" />
                    </a>
                </div>
                <div className={styles.footerColumn}>
                    <h3>About</h3>
                    <a href="/about-me">About</a>
                    <a href="/contact">Contact</a>
                </div>
                <div className={styles.footerColumn}>
                <h3>Socials</h3>
                    <a href="https://www.instagram.com/brandofstrength/">
                        <img src="./images/instagram.png" alt="instagram" />
                        <span>Instagram</span>                            
                    </a>
                    <a href="https://www.etsy.com/shop/BrandOfStrength?ref=seller-platform-mcnav">
                        <img src="./images/etsy.png" alt="etsy" />
                        <span>Etsy</span>                    
                    </a>
                </div>
            </div>
            <div className={styles.copyrightContainer}>
                <p>Copyright © 2026 Brand of Strength - All Rights Reserved.</p>
            </div>
        </footer>
    )
    
}

export default Footer;
