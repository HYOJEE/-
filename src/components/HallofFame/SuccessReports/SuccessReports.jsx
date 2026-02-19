import React from 'react';
import './style.css';

const SuccessReports = () => {
    return (
        <section className="reports-section">
            <div className="inner">
                
                {/* 1. SUCCESS REPORTS Row */}
                <div className="success-row">
                    {/* 타이틀 박스 */}
                    <div className="success-title-box">
                        <h2 className="report-title">
                            SUCCESS
                            <br />
                            REPORTS
                        </h2>
                    </div>
                    
                    {/* 카드 이미지들 */}
                    <img src="/images/success.png" alt="Success Report Card 1" className="report-card" />
                    <img src="/images/success.png" alt="Success Report Card 2" className="report-card" />
                </div>

                {/* 2. INSIGHTS Row */}
                <div className="insights-row">
                    {/* 카드 이미지들 */}
                    <img src="/images/insights.png" alt="Insights Card 1" className="report-card" />
                    <img src="/images/insights.png" alt="Insights Card 2" className="report-card" />

                    {/* 타이틀 박스 */}
                    <div className="insights-title-box">
                        <h2 className="report-title">INSIGHTS</h2>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SuccessReports;