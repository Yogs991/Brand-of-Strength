import { useState } from "react";

const Contact = ()=>{
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email,setEmail] = useState('');

    const handleSubmit = (e)=>{
        e.preventDefault();

        // const serviceId = 'Add from emailJs';
        // const templateId = 'Add from emailJs';
        // const publickey = 'Add from emailJs';
    }

    // const templateParams = {
    //     from_name: name,
    //     from_email: email, 
    //     to_name: 'Goy',
    //     message: message
    // }

    return(
        <form onSubmit={handleSubmit} className="emailForm">
            <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange = {(e)=> setName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Your surname"
                value={surname}
                onChange = {(e)=> setSurname(e.target.value)}
            />

            <input 
                type="email"
                placeholder="Your email"
                value={email}
                onChange= {(e)=> setEmail(e.target.value)} 
            />

        </form>
    )
}

export default Contact;
