import React from 'react';

import './style.css';

const ThemesVisual = () => {
    return (
        <section className="themes-visual">
            <div className="inner">
                {/* 1. 빅 타이포 */}

                <h1 className="themes-big-typo">THEMES</h1>

                {/* 2. 텍스트 그룹 (타이틀 + 본문) */}

                {/* 이미지상 타이틀과 본문 사이는 119px보다 좁으므로 그룹으로 묶어 관리합니다 */}

                <div className="themes-text-group">
                    <h2 className="themes-title">CHOOSE YOUR STORY</h2>

                    <div className="themes-desc">
                        <p>당신이 완성할 마지막 조각, 이곳에 있습니다.</p>

                        <p>테마를 선택하는 순간,</p>

                        <p>이야기는 현실이 됩니다.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ThemesVisual;
