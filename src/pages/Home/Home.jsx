import Navbar from '../../components/Header/Header';
import styles from './Home.module.css';

const Home = ()=>{
    return(
    <>
        <Navbar />
        <section className={styles.homeSection}>
            <video className={styles.heroVideo} autoPlay loop muted playsInline>
                    <source src='/images/background-video.mp4' type='video/mp4'/>
                    Your browser does not support the video tag
            </video>
            <div className={styles.videoOverlay}></div>
            <div className={styles.homeMain}>
                <h1>Brand of Strength</h1>
                <p>Testing home.jsx component</p>
            </div>
        </section>
    </>
    )
}

export default Home;
