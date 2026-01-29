import React from 'react';
import { Link } from 'react-router-dom';
import './AboutBanner.scss';
import bannerOne from '../../assets/about/banner/banner_1.png';
import bannerTwo from '../../assets/waleed.png';
import pattern from '../../assets/banner/pattern.png';

const AboutBanner = () => {
    return (
        <section className='about-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-5">
                                <div className="about-banner-text">
                                    <h2>About Next8Freights</h2>
                                    <p>
                                        Next8Freights is a modern logistics and freight forwarding company
                                        specializing in air, sea, and ground transportation. We deliver
                                        reliable, secure, and cost-effective shipping solutions designed
                                        to help businesses move faster and grow globally.
                                    </p>

                                    <div className="theme-btn">
                                        <Link to='/contact'>Contact Us</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="about-banner-img">
                                    {/* <img src={bannerOne} alt="about banner"/> */}
                                    <img src={bannerTwo} alt="Next8Freights logistics banner"/>
                                    <img className='pattern' src={pattern} alt="decorative pattern"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutBanner;
