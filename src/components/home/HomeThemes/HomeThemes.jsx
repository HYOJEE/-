import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const HomeThemes = () => {
    const cardsRef = useRef([]);

    const themeData = [
        { id: 1, img: '/images/card1.png', alt: 'Afterlife Airlines' },
        { id: 2, img: '/images/card2.png', alt: 'Wizard' },
        { id: 3, img: '/images/card3.png', alt: 'Mad House' },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    {
                        scale: 0.8,
                        opacity: 0,
                        y: 50,
                    },
                    {
                        scale: 1,
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 95%', // 거의 화면 끝에 닿을 때 시작
                            end: 'top 70%', // 중간 오기 전 완료
                            scrub: 1, // 스크롤 속도에 맞춰 부드럽게
                        },
                    }
                );
            });
        });

        return () => ctx.revert(); // 컴포넌트 언마운트 시 메모리 누수 방지
    }, []);

    return (
        <section className="home-themes">
            <div className="inner">
                <h2 className="big-typo">
                    ESCAPE
                    <br />
                    THE ORDINARY
                </h2>

                <div className="card-list">
                    {themeData.map((theme, index) => (
                        <div
                            key={theme.id}
                            className="card-item"
                            ref={(el) => (cardsRef.current[index] = el)}
                        >
                            <img src={theme.img} alt={theme.alt} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeThemes;
