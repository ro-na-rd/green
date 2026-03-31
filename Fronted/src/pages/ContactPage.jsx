import Navbar from '../components/Navbar.jsx';
import ContactSection from '../components/ContactSection.jsx';
import Footer from '../components/Footer.jsx';

const ContactPage = () => {
  return (
    <div className="page-landing">
      <Navbar />
      <main style={{ paddingTop: '5rem', minHeight: 'calc(100vh - 60px)' }}>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
