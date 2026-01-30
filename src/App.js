import './App.scss';
import Home from './pages/Home';
import { Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Services from './pages/Services';
import BlogsPage from './pages/BlogsPage';
import Contactus from './pages/Contact/Contactus';
import CaseStudy from './pages/CaseStudies/CaseStudy';
import Profile from './pages/Profile';
import DynamicPage from './pages/Dynamics';
import { FloatingWhatsApp } from 'react-floating-whatsapp';
import profile from '../src/assets/Logo PNG.png';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);
function App() {
  return (
    <Elements stripe={stripePromise}>
      <FloatingWhatsApp
  phoneNumber="13438903369" // apna WhatsApp number yahan likhein
  accountName="Next8Freights"
  avatar={profile}// optional: apka brand ya profile image
  statusMessage="Typically replies within 1 hour"
  chatMessage="Hi there! How can I help you today?"
  allowClickAway
  notification
  notificationSound
/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/career" element={<CaseStudy />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/:url" element={<DynamicPage />} />
        <Route path="/contact" element={<Contactus />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </Elements>
  );
}

export default App;
