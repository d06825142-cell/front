import React from 'react';
import './SingleBlog.scss';
import Navbar from '../../components/Navbar/Navbar';
import {  useParams } from 'react-router-dom';
import BlogData from '../../sections/Blogs/BlogData';
import Footer from '../../sections/Footer/Footer';
import ServiceBanner from '../../sections/ServiceBanner/ServiceBanner';

const SingleBlog = () => {

    const {url} = useParams();
    const blog = BlogData.find(blog => blog.url === url);
    const {title, img,category, description} = blog;

    return (
        <>
            <Navbar />
            <ServiceBanner/>
            <section className='section-bg pb-70 single-blog'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-9">
                                <main className="single-blog-area">
                                <p className="single-blog-category">
                                    {category}
                                </p>
                                <h2 className="single-blog-title">{title}</h2>
                                <img className='single-blog-banner' src={img} alt="blog banner"/>
                                <p className="single-blog-text">{description}</p>
    </main> 
                        </div>
                    
                    </div>
                </div>
            </section>
            <Footer/>
        </>
    );
};

export default SingleBlog;