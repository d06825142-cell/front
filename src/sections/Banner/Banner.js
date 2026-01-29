import React from 'react';
import './Banner.scss';
import { BsFillArrowDownCircleFill } from "react-icons/bs";
import {Link} from 'react-router-dom';
import bannerImg from '../../assets/banner/1.png';
import waleed from '../../assets/waleedshort.jpeg';
import bannerPattern from '../../assets/banner/pattern_02.png';
import shapeTwo from '../../assets/banner/vector_02.png';
import shapeThree from '../../assets/banner/vector_03.png';
import shapeFour from '../../assets/banner/pattern.png';

const Banner = () => {

    return (
        <section className='section-bg section-common banner-section'>
            <div className="d-table">
                <div className="d-table-cell">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="banner-text" data-aos="fade-up" data-aos-duration="2000">
                                    <h1>Next8Freights  Lost Mile Delivery Services 
                                    </h1>
                                    <p>Fast, secure delivery for time-sensitive cargo.</p>

                                    <div className="banner-bottom">
                                        {/* <div className="theme-btn">
                                            <Link to="/contact">Download Letter {""} <BsFillArrowDownCircleFill/></Link>
                                        </div> */}

                                    
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div className="banner-img-area" data-aos="fade-up" data-aos-duration="2000" data-aos-delay="500">
                                    <div className="banner-img">
                                        <img src={bannerImg} alt="banner model" />
                                    </div>
                                   

                                    {/* Vector Shapes */}
                                    <div className="shapes">
                                        {/* <img src={shapeOne} alt="shape" /> */}
                                        <img src={shapeTwo} alt="shape" />
                                        <img src={shapeThree} alt="shape" />
                                        <img src={shapeFour} alt="shape" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Banner Pattern Vector*/}
            <img className='banner-pattern' src={bannerPattern} alt="banner pattern" />
        </section>
    );
};

export default Banner;