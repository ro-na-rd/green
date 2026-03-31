import Navbar from '../components/Navbar.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Partners from '../components/Partners.jsx';
import Footer from '../components/Footer.jsx';

const AboutPage = () => {
  return (
    <div className="page-landing">
      <Navbar />
      <main style={{ paddingTop: '5rem', minHeight: 'calc(100vh - 60px)' }}>
        <Testimonials />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
