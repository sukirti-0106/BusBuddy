import React from 'react';

import Navbar from "../components/Navbar/Navbar";
import Hero from "../sections/Hero/Hero";
import Stats from "../sections/Stats/Stats";
import Features from "../sections/Features/Features";
import HowItWorks from "../sections/HowItWorks/HowItWorks";



import About from "../sections/About/About";
import Contact from "../sections/Contact/Contact";
import Footer from "../components/Footer/Footer";
function Home() {
    return ( 
        <>
        <Navbar/>
        <Hero  />
        <Stats />
        <Features  />
        <HowItWorks/>
        <About />
        <Contact  />
        <Footer/>


        </>
     );
}

export default Home;