import React from 'react';
import './style.css';

const HallofFameVisual = () => {
    return (
        /* 바깥쪽: 화면 전체 너비 배경색 담당 */
        <section className="hall-of-fame-visual">
            {/* 안쪽: 컨텐츠 최대 너비(1920px) 및 정렬 담당 */}
            <div className="inner">
                {/* 1. 상단 빅 타이포 */}
                <h1 className="hof-big-typo">HALL OF FAME</h1>

                {/* 2. 중간 타이틀 */}
                <h2 className="hof-title">THE ESCAPE LOG</h2>

                {/* 3. 하단 본문 텍스트 */}
                <div className="hof-desc">
                    <p>우리는 방탈출을 모으고, 경험을 나누며</p>
                    <p>다음 방을 더 깊게 상상합니다.</p>
                    <p>탈출 이후의 이야기들이 모이는 곳.</p>
                </div>
            </div>
        </section>
    );
};

export default HallofFameVisual;
