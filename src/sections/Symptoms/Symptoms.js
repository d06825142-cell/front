import React from 'react';
import './Symptoms.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ServicesData from '../Services/ServiceData';
import Service from '../../components/Service/Service';

const Symptoms = () => {
 

    return (
        <section className='symptoms-section section-common pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle 
                    subTitle="Case Studies"
                    title="Helping You Achieve Your Goals"
                    description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
                />
    <div className="row">
                    {
                        ServicesData.map(singleService => <Service serviceList={singleService}/>)
                    }
                </div>
            </div>
        </section>
    );
};

export default Symptoms;