import Navbar from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer'
import styles from './About.module.css';

const About = ()=>{
    return(
        <>
            <Navbar />
                <section className={styles.aboutSection}>
                    <div className={styles.pic}>
                        <img src="./images/about-me.png" alt="Ilias coach" />
                    </div>
                    <div className={styles.infoSection}>
                        <h1>About Me</h1>
                        <p>
                            Yo, I am Ilias, a Strength &amp; Conditioning Coach from Greece, specializing in Weightlifting. My
                            love to see people get stronger and enjoy working out has led me to try and combine the two
                            with every client I’ve worked with.
                        </p>
                        <p>
                            I believe that working out while necessary for a healthy and independent life, can be
                            extremely fun when you are relaxed and doing it with the right people.
                            So if you like to talk freely with your coach, learn to lift if you’re a beginner or want to get
                            stronger as an advanced athlete, contact me and let’s talk!
                        </p>
                    </div>
                </section>
            <Footer />
        </>
    )
}

export default About;
