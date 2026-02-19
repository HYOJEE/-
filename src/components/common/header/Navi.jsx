import { Link } from 'react-router-dom';

const Navi = () => {
    return (
        <nav className="nav">
            <ul className="gnb">
                <li>
                    <Link to="/themes">THEMES</Link>
                </li>
                <li>
                    <Link to="/hallofFame">HALL OF FAME</Link>
                </li>

                <li>
                    <Link to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navi;
