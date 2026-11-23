import Navbar from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer'
import styles from './Home.module.css';

const Home = ()=>{
    return(
    <>
        <Navbar />
        <section className={styles.homeSection}>
            <video className={styles.heroVideo} autoPlay loop muted playsInline>
                    <source src='/videos/background-video.webm' type='video/mp4'/>
                    Your browser does not support the video tag
            </video>
            <div className={styles.videoOverlay}></div>
            <div className={styles.homeMain}>
                <div className={styles.titleContainer}>
                    <img src="/images/transparent.png" alt="logo" />
                </div>
                <div className={styles.infoContainer}>
                    <p>Elite Performance for Those Who Lead at the Highest Level.</p>
                </div>
            </div>
        </section>
        <Footer />
    </>
    )
}

export default Home;
