import React from 'react';
import { Link } from 'react-router-dom';
import './ServiceBanner.scss';
import serviceBanner from '../../assets/waleed.png';

const ServiceBanner = () => {
    return (
        <section className='service-banner-section section-common section-bg'>
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-5 col-md-6">
                                <div className="service-banner-text" data-aos="fade-up" data-aos-duration="2000">
                                    <h2>Reliable Logistics</h2>
                                    <p>
                                        Next8Freights delivers smart, secure, and efficient logistics solutions.
                                        From air and sea freight to ground transportation, we ensure your cargo
                                        reaches its destination on time—anywhere in the world.
                                    </p>
                                    <div className="theme-btn">
                                        <Link to="/contact">Get a Shipping Quote</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-7 col-md-6">
                                <div className="service-banner-img" data-aos="fade-up" data-aos-duration="2000">
                                    <img src={serviceBanner} alt="Next8Freights Logistics Services" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceBanner;
