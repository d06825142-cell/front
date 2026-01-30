import React from 'react';
import './Expert.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { BsFillCheckCircleFill } from "react-icons/bs";
import expertImg from '../../assets/waleed.png';

const Expert = () => {
    return (
        <section className='expert-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-text">
                            <SectionTitle 
                                subTitle="Our Mission"
                                title="Empowering Businesses Through Smart Logistics"
                                description="Our mission at Next8Freights is to support business growth by providing dependable logistics solutions backed by expertise, transparency, and innovation. We aim to simplify global shipping while maintaining the highest standards of reliability and service quality."
                            />

                            <ul>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Expert Team with a Logistics-First Mindset

                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Customized Shipping Solutions
                                </li>
                                <li>
                                    <BsFillCheckCircleFill />
                                    Reliable, Transparent & Result-Driven Services
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="expert-img">
                            <img src={expertImg} alt="Bidnest Expertise" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Expert;
