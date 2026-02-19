import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import PartnerLogos from '../../components/home/PartnerLogos/PartnerLogos';
import HomeThemes from '../../components/home/HomeThemes/HomeThemes';
import Visual from '../../components/home/visual/Visual';
import './style.css';

const Home = () => {
    return (
        <>
            <Header />
            <Visual />

            <PartnerLogos />
            <HomeThemes />

            <Footer />
        </>
    );
};

export default Home;
