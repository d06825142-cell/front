import React from 'react';
import './Appointment.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ContactForm from '../../components/ContactForm/ContactForm';

const Appointment = () => {
    return (
        <section className='appointment-section pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row justify-content-center"> {/* Center the content */}
                    <div className="col-lg-8 col-md-10"> {/* Slightly wider for centered layout */}
                        <div className="appointment-form-area">
                         <SectionTitle 
    subTitle="Contact Us"
    title="Logistics at Next8Freights Made Simple"
    description="Experience seamless shipping consultations with Next8Freights — where reliability meets efficiency." 
/>


                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Appointment;
