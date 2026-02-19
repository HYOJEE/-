import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import HeroRank from '../../components/HallofFame/HeroRank/HeroRank';
import SuccessReports from '../../components/HallofFame/SuccessReports/SuccessReports';
import HallofFameVisual from '../../components/HallofFame/HallofFameVisual/HallofFameVisual';
import './style.css';

const HallofFame = () => {
    return (
        <>
            <Header />
            <HallofFameVisual />
            <HeroRank />
            <SuccessReports />
            <Footer />
        </>
    );
};

export default HallofFame;
