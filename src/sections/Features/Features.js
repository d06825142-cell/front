import React from 'react';
import './Features.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import IconList from '../../components/IconList/IconList';
import featuresData from './FeaturesData';
import { Link } from 'react-router-dom';

const Features = () => {

    return (
        <section className='section-bg section-common features-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
            <SectionTitle 
                    subTitle="Our Services" 
                    title="Smart Logistics Solutions for Your Business Needs" 
                    description="We provide reliable and efficient logistics solutions designed to help your business move faster and grow smarter in today’s global market. From planning to delivery, our tailored services ensure smooth, secure, and on-time shipments." 
                />
                <div className="row align-items-center">
                    {
                        featuresData.map(singleFeature => 
                            <IconList 
                                icon={singleFeature.icon} 
                                title={singleFeature.title}
                                description={singleFeature.description}
                                url={singleFeature.url}
                            />
                        )
                    }
                   {/* <div className="col-12 d-flex justify-content-end mt-4 theme-btn">
                        <Link to="/singleservice" className="read-more-btn">Read More</Link>
                    </div> */}
                </div>
            </div>
        </section>
    );
};

export default Features;
