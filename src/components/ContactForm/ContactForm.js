import React, { useEffect, useState } from 'react';
import './ContactForm.scss';
import icon from '../../assets/banner/icons/Calling.png';

const ContactForm = () => {
    const [minDateTime, setMinDateTime] = useState('');

    useEffect(() => {
        const now = new Date();
        const localISOTime = now.toISOString().slice(0, 16); // Format: yyyy-MM-ddTHH:mm
        setMinDateTime(localISOTime);
    }, []);

    return (
        <form>
            <div className="row">
                {/* Name Field */}
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" className="form-control" placeholder="Enter your name..." />
                    </div>
                </div>

                {/* Email Field */}
                <div className="col-lg-6">
                    <div className="form-group">
                        <label>E-mail Address</label>
                        <input type="email" className="form-control" placeholder="Enter email address..." />
                    </div>
                </div>

                {/* Meeting Date & Time */}
                {/* <div className="col-lg-12">
                    <div className="form-group">
                        <label>Meeting Date & Time</label>
                        <input 
                            type="datetime-local" 
                            className="form-control" 
                            min={minDateTime} 
                        />
                    </div>
                </div> */}

                {/* Message Field */}
                <div className="col-lg-12">
                    <div className="form-group">
                        <label>Message</label>
                        <textarea className="form-control" placeholder="Enter your message..." rows="3"></textarea>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="col-lg-12 d-flex justify-content-end">
                    <button type="submit" className="btn appointment-btn">Submit</button>
                </div>
            </div>
        </form>
    );
};

export default ContactForm;
