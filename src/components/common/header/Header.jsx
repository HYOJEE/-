import { Link } from 'react-router-dom';
import './style.css';

const Header = () => {
    return (
        <header id="header">
            <div className="inner">
                {/* 1. 왼쪽 메뉴 그룹 */}
                <nav className="nav_side left">
                    <ul>
                        <li>
                            <Link to="/Themes">THEMES</Link>
                        </li>
                        <li>
                            <Link to="/HallofFame">HALL OF FAME</Link>
                        </li>
                    </ul>
                </nav>

                <h1 className="logo">
                    <Link to="/">
                        <img src="../public/images/logo.png" alt="ESCAPE 로고" />
                    </Link>
                </h1>

                {/* 3. 오른쪽 메뉴 그룹 + 언어 버튼 (올려주신 lang.png 사용) */}
                <nav className="nav_side right">
                    <ul>
                        <li>
                            <Link to="/Contact">CONTACT</Link>
                        </li>
                        <li className="lang_item">
                            <button className="btn_lang">
                                <img src="../public/images/lang.png" alt="언어설정" />
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
