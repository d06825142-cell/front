import React from 'react';
import './ServicesPage.scss';
import Navbar from '../../components/Navbar/Navbar';
import { Link, useParams } from 'react-router-dom';
import ServicesPageData from './ServicesPageData';
import Footer from '../../sections/Footer/Footer';
import ServiceBanner from '../../sections/ServiceBanner/ServiceBanner';

const ServicesPage = () => {
    const { url } = useParams();
    const service = ServicesPageData.find(service => service.url === url);

    if (!service) {
        return (
            <>
                <Navbar />
            <ServiceBanner/>
                <section className='section-bg pb-70 single-blog'>
                    <div className="container text-center pt-100">
                        <h2>Services Not Found</h2>
                        <p className="mt-3">The services you're looking for doesn't exist.</p>
                        <Link to="/" className="btn btn-primary mt-4">Go Back to Home</Link>
                    </div>
                </section>
                <Footer />
            </>
        );
    }

    const { img, description, title } = service;

    return (
        <>
            <Navbar />
            <ServiceBanner/>

            <section className='section-bg pb-70 single-blog'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-9 mx-auto">
                            <main className="single-blog-area">
                                <p className="single-blog-category">{title}</p>
                                <img className='single-blog-banner' src={img} alt={title} />
                                {description.map((section, idx) => (
  <div key={idx} className="service-section">
    <h3 className="service-title">{section.title}</h3>
    <p className="service-description">{section.content}</p>
  </div>
))}


                                <div className="text-center mt-5">
                                    <Link to="/contact" className="btn btn-outline-primary">
                                        Start Your Campaign with Bidnest
                                    </Link>
                                </div>
                            </main>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default ServicesPage;
