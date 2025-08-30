import React from "react";
import "./ResumePage.css";

function ResumePage() {
  return (
    <div className="resume-container">
      <header className="resume-header">
        <img src="/frontend_banner_2112x480.png" alt="banner" className="banner" />
        <h1>我的履歷</h1>
      </header>

      <section className="profile-section">
        <img src="/alex.jpg" alt="profile" className="profile-pic" />
        <h2>葉庭豪</h2>
        <p>軟體工程師 | React & 前端開發</p>
      </section>

      <section className="about-section">
        <h3>關於我</h3>
        <p>
          我是一名熱愛程式設計的軟體工程師，熟悉 JavaScript、React 以及前端開發技術，並且對新技術充滿熱情。
        </p>
      </section>

      <section className="skills-section">
        <h3>技能</h3>
        <ul>
          <li>HTML / CSS / JavaScript</li>
          <li>React / Vite</li>
          <li>Git / GitHub</li>
        </ul>
      </section>

      <section className="contact-section">
        <h3>聯絡我</h3>
        <p>Email: example@mail.com</p>
      </section>

      <footer className="resume-footer">
        <audio controls>
          <source src="/music.mp3" type="audio/mpeg" />
          您的瀏覽器不支援音樂播放
        </audio>
        <p>© 2025 葉庭豪</p>
      </footer>
    </div>
  );
}

export default ResumePage;
