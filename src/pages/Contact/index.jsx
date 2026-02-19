import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import ContactContent1 from '../../components/contact/contactCon1/ContactContent1';
import ContactContent2 from '../../components/contact/contactCon2/ContactContent2';
import ContactVisual from '../../components/contact/contactVisual/ContactVisual';
import './style.css';

const Contact = () => {
    return (
        <>
            <Header />
            <ContactVisual />
            <ContactContent1 />
            <ContactContent2 />
            <Footer />
        </>
    );
};

export default Contact;
