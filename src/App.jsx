import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// 폴더 내의 index.jsx를 불러오기 위해 경로 뒤에 /index를 붙입니다.
import Home from './pages/home/index'; // 폴더명이 소문자 'home'
import Themes from './pages/Themes/index';
import HallofFame from './pages/HallofFame/index';
import Contact from './pages/Contact/index';

const App = () => {
    return (
        <BrowserRouter>
            <div id="wrap">
                <Routes>
              
                    <Route path="/" element={<Home />} />

                 
                    <Route path="/Themes" element={<Themes />} />
                    <Route path="/HallofFame" element={<HallofFame />} />
                    <Route path="/Contact" element={<Contact />} />

               
                    <Route path="*" element={<Home />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;
