import About from "@/componant/About";
import CTA from "@/componant/CTA";
import Footer from "@/componant/Footer";
import Hero from "@/componant/Hero";
import Navbar from "@/componant/Navbar";
import Office from "@/componant/Office";
import Services from "@/componant/Services";
import Testimonials from "@/componant/Testimonials";

export default function Home(){
    return (
        <main>
            <Navbar/>
            <Hero/>
            <Services/>
            <About/>
            <Office/>
            <Testimonials/>
            <CTA/>
            <Footer/>
        </main>
    )
}