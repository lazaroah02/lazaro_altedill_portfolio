import './index.css'
import ContactButtons from '@/components/ContactButtons';

export function Contact({id}) {
    return ( 
        <section className = "contact-card" id = {id}>
            <header>Contact Me</header>
            <ContactButtons/>
            <div className = "contact-cv-buttons">
                <a className="cv-download-button" href = "/cv/CV-ES.pdf" download>Download CV (ES)</a>
                <a className="cv-download-button" href = "/cv/CV-EN.pdf" download>Download CV (EN)</a>
            </div>
            <footer>lazaroaltedill@gmail.com</footer>
        </section>
     );
}

