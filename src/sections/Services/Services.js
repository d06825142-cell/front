import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import './Services.scss';
import ServicesData from './ServiceData';
import Service from '../../components/Service/Service';
import { Link } from 'react-router-dom';
import { BsFillArrowRightCircleFill } from "react-icons/bs";


const Services = () => {
    return (
        <section className='service-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-sm-6">
                        <SectionTitle title="Helping You Achieve Your Goals

" subTitle="Workings With Brands"/>
                    </div>
                    <div className="col-lg-6 col-sm-6">
                        <p className='service-title-text'>At Next8Freights, we move more than cargo — we support your growth. Through reliable logistics, smart planning, and on-time delivery, we help your business reach new markets, reduce delays, and achieve its goals with confidence.

.</p>
                    </div>
                </div>

                <div className="row">
                    {
                        ServicesData.map(singleService => <Service serviceList={singleService}/>)
                    }
                </div>
            </div>

            {/* <div className="services-link text-center">
                <Link to='/case_study'>
                    View all Case Studies
                    <BsFillArrowRightCircleFill/>
                </Link>
            </div> */}
        </section>
    );
};

export default Services;