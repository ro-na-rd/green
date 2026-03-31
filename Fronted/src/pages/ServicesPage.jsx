import Navbar from '../components/Navbar.jsx';
import Services from '../components/Services.jsx';
import Footer from '../components/Footer.jsx';

const ServicesPage = () => {
  return (
    <div className="page-landing">
      <Navbar />
      <main style={{ paddingTop: '5rem', minHeight: 'calc(100vh - 60px)' }}>
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
