import React, { useState } from 'react';

import './style.css';

const ThemeSearch = () => {
    const [isOpen, setIsOpen] = useState(false);

    const [selected, setSelected] = useState('THEMES');

    const themes = ['FANTASY', 'MYSTERY', 'DRAMA', 'ROMANCE', 'HORROR', 'S.F.', 'OUTDOOR', 'NEW'];

    return (
        <div className="main-layout">
            {/* 검색바 */}

            <div className="search-bar-container">
                <input type="text" placeholder="SHEARCH" className="search-input" />

                <span className="search-icon">
                    {/* 경로 확인: public 폴더 기준일 경우 /images/... */}

                    <img src="/images/search.png" alt="search-icon" />
                </span>
            </div>

            {/* 테마 선택 드롭다운 컨테이너 */}

            <div className="dropdown-wrapper">
                <div
                    className={`themes-box ${isOpen ? 'active' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="label-text">{selected}</span>

                    {/* 화살표 아이콘: 텍스트 ∧∨ 대신 이미지로 교체 */}

                    <span className={`arrow-icon ${isOpen ? 'up' : ''}`}>
                        <img src="/images/arrow_down.png" alt="arrow-icon" />
                    </span>
                </div>

                {/* 리스트 박스 */}

                {isOpen && (
                    <div className="list-full-container">
                        {themes.map((theme, index) => (
                            <div
                                key={index}
                                className="theme-item"
                                onClick={() => {
                                    setSelected(theme);

                                    setIsOpen(false);
                                }}
                            >
                                {theme}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ThemeSearch;
