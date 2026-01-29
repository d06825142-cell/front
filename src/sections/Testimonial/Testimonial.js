import React from 'react';
import './Testimonial.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import review1 from '../../assets/review/review1.png';
import review2 from '../../assets/review/review2.png';
import review3 from '../../assets/review/review3.png';
import review4 from '../../assets/review/review4.png';
import review5 from '../../assets/review/review5.png';
import review6 from '../../assets/review/review6.png';
import review7 from '../../assets/review/review7.png';
import review8 from '../../assets/review/review8.png';
import review9 from '../../assets/review/review9.png';
import review10 from '../../assets/review/review10.png';
import review11 from '../../assets/review/review11.png';
import review12 from '../../assets/review/review12.png';
import review13 from '../../assets/review/review13.png';
import review14 from '../../assets/review/review14.png';
import review15 from '../../assets/review/review15.png';
import review16 from '../../assets/review/review16.png';
import review17 from '../../assets/review/review17.png';
import review18 from '../../assets/review/review18.png';
import review19 from '../../assets/review/review19.png';
import review20 from '../../assets/review/review20.png';
import review21 from '../../assets/review/review21.png';
import review22 from '../../assets/review/review22.png';
import review23 from '../../assets/review/review23.png';
import review24 from '../../assets/review/review24.png';
import review25 from '../../assets/review/review25.png';
import review26 from '../../assets/review/review26.png';
import review27 from '../../assets/review/review27.png';
import review28 from '../../assets/review/review28.png';

import TestimoniCard from '../../components/TestimoniCard/TestimoniCard';
import { AiFillStar } from "react-icons/ai";
import Slider from "react-slick";

const Testimonial = () => {

    const testimonails = [
        { img: review1 },
        { img: review2 },
        { img: review3 },
        { img: review4 },
        { img: review5 },
        { img: review6 },
        { img: review7 },
        { img: review8 },
        { img: review9 },
        { img: review10 },
        { img: review11 },
        { img: review12 },
        { img: review13 },
        { img: review14 },
        { img: review15 },
        { img: review16 },
        { img: review17 },
        { img: review18 },
        { img: review19 },
        { img: review20 },
        { img: review21 },
        { img: review22 },
        { img: review23 },
        { img: review24 },
        { img: review25 },
        { img: review26 },
        { img: review27 },
        { img: review28 }
    ]

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        autoplay: true,              // Auto-move slider
        autoplaySpeed: 2000,         // Delay between slides (in ms)
        arrows: true,                // Show left/right arrows
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 575,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    

    return (
        <section className='testimonail-section section-bg section-common pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                    <SectionTitle 
  subTitle="TESTIMONIAL"
  title="What Our Clients Say About Bidnest"
/>


                    </div>
                    <div className="col-lg-6">
                        <p className="pt-5">We pride ourselves on delivering top-notch digital solutions. Here’s what some of our satisfied clients have to say about working with Bidnest.
                        </p>
                    </div>
                </div>

                <Slider {...settings} className="testimoni-slider">
                    {
                        testimonails.map(testimonail => <TestimoniCard testimonail={testimonail} />)
                    }
                </Slider>
               
            </div>
        </section>
    );
};

export default Testimonial;