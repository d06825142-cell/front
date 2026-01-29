import React from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import priorityImg from '../../assets/waleed.png';
import './Priority.scss';

const Priority = () => {
    return (
        <section className='priority-section emergency-section' data-aos="fade-up" data-aos-duration="2000">
            <div className="container-fluid">
                <div className="row align-items-center">
                    
                    {/* Image Column */}
                    <div className="col-lg-6 col-md-6">
                        <div className="priority-img">
                            <img src={priorityImg} alt="Next8Freights Priority" />
                        </div>
                    </div>

                    {/* Text Column */}
                    <div className="col-lg-6 col-md-6">
                        <div className="priority-text">
                            <SectionTitle 
                                subTitle="OUR PRIORITY" 
                                title="Reliable Logistics, Always Our Priority"
                                description="At Next8Freights, your shipments are our mission. We prioritize timely, secure, and cost-effective freight solutions tailored to help your business move efficiently across the globe."
                            />

                            <div className="theme-btn">
                                <Link to='/contact'>Get a Shipping Quote</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Priority;
