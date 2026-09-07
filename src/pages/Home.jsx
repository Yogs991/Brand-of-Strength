import Navbar from '../components/Navbar';

const Home = ()=>{
    return(
        <>
            <div className="home-header">
                <h2>Brand of Strength</h2>
                <Navbar />
            </div>
            <div className='home-main'>
                <h1>Test</h1>
                <p>Testing home.jsx component</p>
            </div>
        </>
    )
}

export default Home;
