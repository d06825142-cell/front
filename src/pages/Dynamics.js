// pages/DynamicPage.jsx
import { useParams } from 'react-router-dom';
import CaseStudy from './CaseStudies/CaseStudy';
import ServicesPage from './ServicesPage/ServicesPage';

const caseStudyUrls = ['case1', 'case2'];
const serviceUrls = ['service1', 'service2', 'service3'];

const DynamicPage = () => {
  const { url } = useParams();

  if (caseStudyUrls.includes(url)) {
    return <CaseStudy />;
  } else if (serviceUrls.includes(url)) {
    return <ServicesPage />;
  } else {
    return <div>404 Not Found</div>;
  }
};

export default DynamicPage;
