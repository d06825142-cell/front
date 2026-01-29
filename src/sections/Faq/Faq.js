import React from 'react';
import './Faq.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const Faq = () => {
    return (
        <section className='faq-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle
                    subTitle="FAQ"
                    title="Frequently Asked Questions"
                />

                <div className="accordian-area">
                    <div className="accordion" id="accordionExample">

                        {/* Question 1 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="headingOne">
                                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                    Is there any cost for a shipping consultation?
                                </button>
                            </h2>
                            <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    No, our initial shipping consultation is completely free. We’ll analyze your logistics needs and suggest the most efficient, cost-effective solution without any obligation.
                                </div>
                            </div>
                        </div>

                        {/* Question 2 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="headingTwo">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                    What types of freight services does Next8Freights offer?
                                </button>
                            </h2>
                            <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    We provide **air, sea, and ground freight services**, along with end-to-end logistics management, warehousing, and custom shipping solutions tailored to your business, anywhere in the world.
                                </div>
                            </div>
                        </div>

                        {/* Question 3 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="headingThree">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                    How long does it take to deliver shipments internationally?
                                </button>
                            </h2>
                            <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    Delivery times depend on shipping method and destination. Air freight is fastest, often 1–7 days, while sea freight may take several weeks. Ground transport timelines vary by route and distance.
                                </div>
                            </div>
                        </div>

                        {/* Question 4 */}
                        <div className="accordion-item">
                            <h2 className="accordion-header" id="headingFour">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                    Do you provide services outside the USA?
                                </button>
                            </h2>
                            <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    Absolutely! Our head office is in the USA, but we provide **global logistics solutions**. We serve clients worldwide, including **Dubai, Japan, Germany**, and beyond, with solutions tailored to local regulations and business needs.
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
