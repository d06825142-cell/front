import React from 'react';
import './Safety.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const Safety = () => {
    return (
        <section className='safty-section pt-100 section-bg section-common pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle 
                    subTitle="Client Collaboration"
                    title="Experience How We Build Trust & Deliver Results"
                    description="At Bidnest, we believe that clear communication, transparency, and client-focused strategies are the pillars of a successful partnership. Watch how we collaborate with clients to fuel growth."
                />

                <div className="safety-video ratio ratio-16x9">
                    <iframe 
                        src="https://www.youtube.com/embed/176tIIko1m8?si=BrVcvqe4Q4cpcLib" 
                        title="Bidnest Client Meeting" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Safety;
