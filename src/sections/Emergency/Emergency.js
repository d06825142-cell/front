import React from 'react';
import './Emergency.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import waleed from '../../assets/waleed.png';
import { Link } from 'react-router-dom';

const Emergency = () => {
    return (
        <section className='emergency-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container-fluid">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="emergency-img">
                            <img src={waleed} alt="Emergency" />
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="emergency-text">
                            <SectionTitle subTitle="About Us"  title="Reliable Logistics Solutions Built for Global Businesses" description="Next8Freights is a modern logistics and freight forwarding company committed to delivering reliable, efficient, and cost-effective shipping solutions. We specialize in air, sea, and ground freight, providing end-to-end logistics support tailored to the needs of growing businesses.

Driven by innovation and a customer-first approach, we focus on timely deliveries, secure handling, and transparent communication. Our experienced team works closely with clients to simplify complex logistics and ensure every shipment reaches its destination safely and on time.

At Next8Freights, we don’t just move goods — we help move businesses forward."/>

                            {/* <div className="theme-btn">
                                <Link to='/'>Book an appointment</Link>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Emergency;