import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../sections/Footer/Footer';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { useNavigate } from 'react-router-dom';
import './CaseStudy.scss';
import API_BASE_URL from '../../api/config';

const LogisticsCareer = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    
    // Check if user is logged in and hasn't submitted application
    useEffect(() => {
        const checkUserStatus = async () => {
            const token = localStorage.getItem('token');
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            // If not logged in, redirect to home
            if (!token || !currentUser) {
                navigate('/');
                return;
            }

            // Check if user has already submitted an application
            try {
                const response = await fetch(`${API_BASE_URL}/api/career/my-application`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await response.json();
                if (data.application) {
                    // Store in localStorage for profile display
                    localStorage.setItem('careerApplication', JSON.stringify(data.application));
                    navigate('/profile');
                    return;
                }
            } catch (error) {
                console.error('Error checking career application:', error);
                // If error, allow access to form
            }
        };

        checkUserStatus();
    }, [navigate]);
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        whatsapp: '',
        position: '',
        dateOfBirth: '',
        qualifications: '',
        profileImage: null,
        cvFile: null,
        cnicFile: null
    });

    const jobOptions = [
        'Logistics Coordinator',
        'Freight Manager',
        'Warehouse Supervisor',
        'Operations Executive',
        'Customer Support',
        'Salesman',
        'Receptionist',
        'Driver',
        'Chokidar',
        'Loader',
        'Forklift Operator',
        'Inventory Manager',
        'Transport Manager',
        'Delivery Executive',
        'Store Keeper',
        'Quality Control Inspector'
    ];

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('Authentication required. Please login again.', {
                    position: 'top-right',
                    autoClose: 5000,
                });
                navigate('/');
                return;
            }

            // Create FormData for file uploads
            const formDataToSend = new FormData();
            formDataToSend.append('fullName', formData.fullName);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('whatsapp', formData.whatsapp);
            formDataToSend.append('position', formData.position);
            formDataToSend.append('dateOfBirth', formData.dateOfBirth);
            formDataToSend.append('qualifications', formData.qualifications);

            if (formData.profileImage) {
                formDataToSend.append('profileImage', formData.profileImage);
            }
            if (formData.cvFile) {
                formDataToSend.append('cvFile', formData.cvFile);
            }
            if (formData.cnicFile) {
                formDataToSend.append('cnicFile', formData.cnicFile);
            }

            const response = await fetch(`${API_BASE_URL}/api/career/apply`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                    // Don't set Content-Type for FormData, let browser set it with boundary
                },
                body: formDataToSend,
            });

            const data = await response.json();

            if (response.ok) {
                toast.success('Your application has been submitted successfully!', {
                    position: 'top-right',
                    autoClose: 3000,
                });

                // Store application data in localStorage for profile view
                const applicationData = {
                    ...data.application,
                    submittedAt: new Date().toISOString()
                };
                localStorage.setItem('careerApplication', JSON.stringify(applicationData));

                // Redirect to profile page
                setTimeout(() => {
                    navigate('/profile');
                }, 1500);
            } else {
                toast.error(data.error || 'Failed to submit application. Please try again.', {
                    position: 'top-right',
                    autoClose: 5000,
                });
            }
        } catch (error) {
            console.error('Career application error:', error);
            toast.error('Network error. Please check your connection and try again.', {
                position: 'top-right',
                autoClose: 5000,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <ToastContainer />
            <section className='logistics-career-section pt-100 pb-70 section-bg'>
                <div className="container">
                    <SectionTitle
                        subTitle="CAREERS"
                        title="Join Our Logistics Team"
                        description="We're always looking for talented individuals to join our growing logistics and transportation team. Fill out the application form below and apply for your desired position."
                    />

                    <div className="career-form">
                        {/* Profile Image Upload - Top Center */}
                        <div className="profile-image-container text-center mb-4">
                            <div className="profile-image-wrapper">
                                <div className="profile-image-circle">
                                    {formData.profileImage ? (
                                        <img 
                                            src={URL.createObjectURL(formData.profileImage)} 
                                            alt="Profile" 
                                            className="profile-preview"
                                        />
                                    ) : (
                                        <div className="profile-placeholder">
                                            <i className="fas fa-user"></i>
                                            <p>Click to upload photo</p>
                                        </div>
                                    )}
                                </div>
                                <input 
                                    type="file" 
                                    name="profileImage" 
                                    onChange={handleChange} 
                                    accept="image/*" 
                                    style={{ display: 'none' }}
                                    id="profileImageInput"
                                />
                                <button 
                                    type="button" 
                                    onClick={() => document.getElementById('profileImageInput').click()} 
                                    className="upload-photo-btn"
                                >
                                    {formData.profileImage ? 'Change Photo' : 'Upload Photo'}
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                {/* Full Name */}
                                <div className="col-md-6">
                                    <label>Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                {/* Email */}
                                <div className="col-md-6">
                                    <label>Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email"
                                    />
                                </div>

                                {/* WhatsApp */}
                                <div className="col-md-6">
                                    <label>WhatsApp Number *</label>
                                    <input
                                        type="tel"
                                        name="whatsapp"
                                        value={formData.whatsapp}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your WhatsApp number"
                                    />
                                </div>

                                {/* Position */}
                                <div className="col-md-6">
                                    <label>Position Applied For *</label>
                                    <select
                                        name="position"
                                        value={formData.position}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Position</option>
                                        {jobOptions.map((job, idx) => (
                                            <option key={idx} value={job}>{job}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Date of Birth */}
                                <div className="col-md-6">
                                    <label>Date of Birth *</label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* Qualifications */}
                                <div className="col-md-6">
                                    <label>Qualifications *</label>
                                    <input
                                        type="text"
                                        name="qualifications"
                                        value={formData.qualifications}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your qualifications"
                                    />
                                </div>

                                {/* Upload CV */}
                                <div className="col-md-6">
                                    <label>Upload CV *</label>
                                    <input
                                        type="file"
                                        name="cvFile"
                                        onChange={handleChange}
                                        accept=".pdf,.doc,.docx"
                                        required
                                    />
                                </div>

                                {/* Upload Government ID */}
                                <div className="col-md-6">
                                    <label>Upload Government ID *</label>
                                    <input
                                        type="file"
                                        name="cnicFile"
                                        onChange={handleChange}
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        required
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="col-12 text-center mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'Submitting...' : 'Submit Application'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default LogisticsCareer;
