import React from 'react';
import './style.css';

const PartnerLogos = () => {
    const logos = [
        { id: 1, src: '/images/minilogo1.png', alt: 'SEOUL ESCAPE ROOM' },
        { id: 2, src: '/images/minilogo2.png', alt: 'keyescape' },
        { id: 3, src: '/images/minilogo3.png', alt: 'MASTER KEY' },
        { id: 4, src: '/images/minilogo4.png', alt: 'PLAY 33' },
        { id: 5, src: '/images/minilogo5.png', alt: 'SHERLOCK HOLMES' },
        { id: 6, src: '/images/minilogo6.png', alt: 'LOGO 6' },
    ];

    return (
        <div className="main-container">
            {/* 롤링 배너 영역 */}
            <div className="rolling-wrapper">
                <div className="rolling-track">
                    {/* 원본 세트 (1~6) */}
                    {logos.map((logo, index) => (
                        <div key={`origin-${index}`} className="logo-item">
                            <img src={logo.src} alt={logo.alt} />
                        </div>
                    ))}
                    {/* 복제 세트 (1~6) - 끊김 없는 연결을 위해 필요 */}
                    {logos.map((logo, index) => (
                        <div key={`clone-${index}`} className="logo-item">
                            <img src={logo.src} alt={logo.alt} />
                        </div>
                    ))}
                </div>
            </div>

            {/* 하단 고정 타이포 영역 */}
            <div className="bottom-content">
                <div className="big-typo-box">
                    <h1 className="main-title">
                        BEYOND
                        <br />
                        THE CLOSED
                        <br />
                        DOOR.
                    </h1>
                </div>
                <div className="sub-text-box">
                    <p>당신의 상식은 이 문 앞에서 무용지물입니다</p>
                    <p>오직 감각으로만 증명하십시오</p>
                </div>
            </div>
        </div>
    );
};

export default PartnerLogos;