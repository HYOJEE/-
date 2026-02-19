import React from 'react';
import './style.css';

const NoHintHero = () => {
    return (
        <section className="no-hint-hero-section">
            <div className="inner">
                {/* 요청하신 CSS가 적용된 컨테이너 */}
                <div className="hero-track">
                    {/* 카드 1: 실버 */}
                    <img
                        src="/images/hero_silver.png"
                        alt="No Hint Hero Silver"
                        className="hero-card"
                    />

                    {/* 카드 2: 골드 */}
                    <img
                        src="/images/hero_gold.png"
                        alt="No Hint Hero Gold"
                        className="hero-card"
                    />

                    {/* 카드 3: 실버 */}
                    <img
                        src="/images/hero_silver.png"
                        alt="No Hint Hero Silver"
                        className="hero-card"
                    />
                </div>
            </div>
        </section>
    );
};

export default NoHintHero;
