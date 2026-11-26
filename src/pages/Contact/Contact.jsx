import {useRef } from "react";
import emailJs from '@emailjs/browser';
import styles from './Contact.module.css';
import Navbar from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer'

const Contact = ()=>{

    const form = useRef();

    const serviceId = import.meta.env.VITE_SERVICEID;
    const templateId = import.meta.env.VITE_TEMPLATEID;
    const publicKey = import.meta.env.VITE_PUBLICKEY;

    const sendEmail = (e)=>{
        e.preventDefault();
        emailJs.sendForm(serviceId, templateId, form.current,{
            publicKey: publicKey
        })
        .then(
            ()=>{
                alert('Successfully sent email!');
            },
        (error)=>{
            console.log('Error sending email: ', error);
        }
        )
    }

    console.log(serviceId, templateId, publicKey);

    return(
        <>
            <Navbar />
            <section className={styles.contact}>
                <h1>Contact us</h1>
                <form ref={form} onSubmit={sendEmail} className={styles.form}>
                    <label>Name</label>
                    <input
                        className={styles.inputField}
                        type="text"
                        placeholder="Your name"
                        name= "name"
                    />
                    <label>Surname</label>
                    <input
                        className={styles.inputField}
                        type="text"
                        placeholder="Your surname"
                        name= "surname"
                    />
                    <label>Email</label>
                    <input
                        className={styles.inputField} 
                        type="email"
                        placeholder="Your email"
                        name= "email"
                    />
                    <label>Message</label>
                    <textarea
                        type="text"
                        className={styles.inputField}
                        placeholder="Your message"
                        name="message"
                    />
                    <button>Submit</button>
                </form>
            </section>
        <Footer />
        </>
    )
}

export default Contact;
