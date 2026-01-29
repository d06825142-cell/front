import React from 'react';
import logo from '../../assets/Logo PNG.png';
import './Footer.scss';
import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from 'react-router-dom';
import call from '../../assets/footer/calling.png';
import time from '../../assets/footer/time.png';
import location from '../../assets/footer/location.png';

const Footer = () => {
  const footerMenu = [
    { name: 'About Us', link: '/about' },
    { name: 'Our Services', link: '/services' },
    { name: 'Track Shipment', link: '/track' },
    { name: 'Blogs', link: '/blogs' },
  ];

  const footerContacts = [
    { title: 'Phone Number', info: '+1 (343) 890-3369', icon: call },
    { title: 'Email', info: 'info@next8freights.com', icon: time },
   { 
  title: 'Head Office (USA)', 
  info: '245 Madison Ave, Suite 1200, New York, NY 10016, USA', 
  icon: location 
},
{ 
  title: 'Branch Office (UAE)', 
  info: 'Office 1402, Marina Plaza, Dubai Marina, Dubai, UAE', 
  icon: location 
}

  ];

  return (
    <footer className='pt-100 pb-70'>
      <div className="container">
        <div className="row">

          {/* Left Column */}
          <div className="col-lg-6 col-md-5">
            <div className="footer-logo">
              <img width='200px' src={logo} alt="Next8Freights logo" />
            </div>
            <p>
              Next8Freights is a modern logistics and freight forwarding company
              providing reliable air, sea, and ground shipping solutions.
              We help businesses move goods safely, efficiently, and on time.
            </p>

            <div className="social-logo">
              <p>Follow us on</p>
              <ul>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <FaFacebookF />
                  </a>
                </li>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                  </a>
                </li>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Column */}
          <div className="col-lg-2 col-md-2">
            <div className="footer-link">
              <p>Quick Links</p>
              <ul>
                {footerMenu.map((item, idx) => (
                  <li key={idx}>
                    <Link to={item.link}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-lg-4 col-md-5">
            <div className="footer-contact">
              <p>Contact & Information</p>
              {footerContacts.map((item, idx) => (
                <div className="contact-list" key={idx}>
                  <div className="contact-icon">
                    <img src={item.icon} alt={item.title} />
                  </div>
                  <div className="contact-text">
                    <p>{item.title}</p>
                    <h5>{item.info}</h5>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="copyright-area">
          <div className='copy-text'>
            <p>&copy; Next8Freights. All Rights Reserved</p>
          </div>
          <div className='copy-links'>
            <ul>
              <li><Link to="/">Terms of Use</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
