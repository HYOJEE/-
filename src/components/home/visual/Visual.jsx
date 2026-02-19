import './style.css';

const Visual = () => {
    return (
        <section className="main_visual">
            <div className="inner">
                {/* 상단 거대 서체 영역 */}
                <h2 className="main_title">ESCAPE</h2>

                {/* 중앙 동영상 영역 */}
                <div className="video_container">
                    <img src="/images/main_img.png" alt="메인 비주얼 이미지" />
                </div>

                {/* 하단 텍스트 영역 */}
                <div className="visual_desc">
                    <p>
                        준비되셨나요?
                        <br />
                        당신의 이름이 적힌
                        <br />
                        새로운 사건 파일이 도착했습니다.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Visual;
