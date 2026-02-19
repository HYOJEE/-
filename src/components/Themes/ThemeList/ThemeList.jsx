import './style.css';

const ThemeList = () => {
    // 1부터 16까지의 배열 생성

    const cardIndexes = Array.from({ length: 16 }, (_, i) => i + 1);

    return (
        <div className="theme-list-section">
            <div className="inner">
                {/* 카드들을 담는 컨테이너 - Grid 적용 */}

                <div className="card-grid">
                    {cardIndexes.map((num) => (
                        <div key={num} className="card-item">
                            <img src={`/images/THEMES${num}.png`} alt={`Theme ${num}`} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ThemeList;
