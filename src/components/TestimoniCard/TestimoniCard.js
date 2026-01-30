import React from 'react';
import './TestimoniCard.scss';

const TestimoniCard = ({testimonail}) => {

    const {img,  } = testimonail;
   
    return (
        <div className='col-lg-4 single-testimoni'>
        <div className="testimonial-card">
            <div className="testimonial-img">
                <img src={img} alt="testimonial" />
            </div>
        </div>
    </div>
    
    );
};

export default TestimoniCard;