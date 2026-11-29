import Navbar from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer'
import styles from './About.module.css';
import {useLanguage} from '../../context/useLanguage.js';

const About = ()=>{

    const { t } = useLanguage();

    return(
        <>
            <Navbar />
                <section className={styles.aboutSection}>
                    <div className={styles.pic}>
                        <img src="./images/about-me.png" loading='lazy' alt={t('aboutAlt')} />
                    </div>
                    <div className={styles.infoSection}>
                        <h1>{t('aboutTitle')}</h1>
                        <p>{t('aboutP1')}</p>
                        <p>{t('aboutP2')}</p>
                        <p>{t('aboutP3')}</p>
                    </div>
                </section>
            <Footer />
        </>
    )
}

export default About;
