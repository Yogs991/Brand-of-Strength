import {useRef } from "react";
import emailJs from '@emailjs/browser';
import styles from './Contact.module.css';
import Navbar from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer'

const Contact = ()=>{
    /*const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email,setEmail] = useState('');

    const handleSubmit = (e)=>{
        e.preventDefault();

        const serviceId = 'service_kndykkr';
        const templateId = 'template_qfk9svj';
        const publicKey = '4uWOJo7T4vJQ8CjGn';

        const templateParams = {
            from_name: name,
            from_surname: surname,
            from_email: email,
            to_name: 'Goy',
        }
        
        emailJs.send(serviceId, templateId, templateParams, publicKey)
            .then((response)=>{
                console.log('Email sent successfully', response);
                setName('');
                setSurname('');
                setEmail('');
            })
            .catch((error)=>{
                console.error('Error sending email:', error);
            })
    }*/

    const form = useRef();

    const serviceId = 'service_kndykkr';
    const templateId = 'template_1vuk7mq';
    const publicKey = '4uWOJo7T4vJQ8CjGn';

    const sendEmail = (e)=>{
        e.preventDefault();
        emailJs.sendForm(serviceId, templateId, form.current,{
            publicKey: publicKey
        })
        .then(
            ()=>{
                console.log('success!');
            },
        (error)=>{
            console.log('Error sending email: ', error);
        }
        )
    }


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
                        // value={name}
                        // onChange = {(e)=> setName(e.target.value)}
                    />
                    <label>Surname</label>
                    <input
                        className={styles.inputField}
                        type="text"
                        placeholder="Your surname"
                        name= "surname"
                        // value={surname}
                        // onChange = {(e)=> setSurname(e.target.value)}
                    />
                    <label>Email</label>
                    <input
                        className={styles.inputField} 
                        type="email"
                        placeholder="Your email"
                        name= "email"
                        // value={email}
                        // onChange= {(e)=> setEmail(e.target.value)} 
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
