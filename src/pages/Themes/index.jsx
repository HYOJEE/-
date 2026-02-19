import ThemeSearch from '../../components/Themes/ThemeSearch/ThemeSearch';
import ThemeList from '../../components/Themes/ThemeList/ThemeList';
import ThemeVisual from '../../components/Themes/ThemeVisual/ThemeVisual';
import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import './style.css';

const Themes = () => {
    return (
        <>
            <Header />
            <ThemeVisual />
            <ThemeSearch />
            <ThemeList />
            <Footer />
        </>
    );
};

export default Themes;
