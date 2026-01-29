import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Navbar from '../../components/Navbar/Navbar';
import './Contactus.scss';
import ContactForm from '../../components/ContactForm/ContactForm';
import Footer from '../../sections/Footer/Footer';

const Contactus = () => {
    return (
        <>
            {/* Hero / Booking Section */}
            <section className='section-bg section-common contact-section'>
                <Navbar />
                <SectionTitle 
                    title="Book A Consultation"
                    description="Ready to move your business forward? Schedule a time that works for you. 
Use our online calendar to book a consultation with our logistics experts—fast, easy, and tailored to your schedule."
                />
            </section>

            {/* Contact Form Section */}
            <section className='contact-form-area' data-aos="fade-up" data-aos-duration="2000">
                <ContactForm />
            </section>

            {/* Footer */}
            <Footer />
        </>
    );
};

export default Contactus;
