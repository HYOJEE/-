import React from 'react';
import './style.css';

const Footer = () => {
  const footerInfo = [
    { id: 1, title: 'CONTACT US', content: '' },
    { id: 2, title: 'INSTAGRAM', content: '' },
    { id: 3, title: 'MAIL', content: '' },
    { id: 4, title: 'INFO', content: '(주) ESCAPE\n대표 김효지' }, // 줄바꿈 처리를 위해 \n 사용
    { id: 5, title: 'BUSINESS NO', content: '482-58-15205' },
    { id: 6, title: 'ADDRESS', content: '서울 서초구 서초대로77길 41 9층' },
  ];

  return (
    <footer className="footer-wrap">
      {/* 1. 민트색 상단 박스 추가 */}
      <div className="project-request-bar">
        <span>PROJECT REQUEST</span>
      </div>

      <div className="footer-content">
        {/* 중간 회색박스 묶음 */}
        <div className="info-container">
          {footerInfo.map((item) => (
            <div key={item.id} className="info-box">
              <span className="box-title">{item.title}</span>
              {/* 줄바꿈 처리를 위해 style에 white-space 추가 */}
              {item.content && (
                <span className="box-content" style={{ whiteSpace: 'pre-line' }}>
                  {item.content}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* 하단 빅타이포 */}
        <h1 className="footer-typo">ESCAPE</h1>
      </div>
    </footer>
  );
};

export default Footer;