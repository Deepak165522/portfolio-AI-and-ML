import React from "react";
import "../styles/about.css";

export default function About() {
return ( <section className="about" id="about"> <div className="container"> <h2>About Me</h2>


    <h3>
      AI & Machine Learning Engineer
      <br />
      <span>
        Data Analytics • Data Science • Generative AI • Full Stack Development
      </span>
    </h3>

    <p>
      I'm Deepak Kumar, a Computer Science undergraduate at Bennett University
      (CGPA: 9.12) with a passion for Artificial Intelligence, Machine Learning,
      Data Science, and Generative AI.

      My journey began with full-stack development, where I built scalable web
      applications and backend systems. Over time, my curiosity shifted toward
      data-driven problem solving, predictive modeling, and intelligent systems.

      I enjoy building AI-powered applications, developing machine learning
      models, analyzing complex datasets, and creating solutions that bridge
      software engineering with modern AI technologies. My interests include
      Large Language Models (LLMs), NLP, Computer Vision, Data Analytics,
      and Generative AI.
    </p>

    <ul className="about__list">
      <li>
        <strong>🎓 Education:</strong> Bennett University — B.Tech Computer
        Science & Engineering (2022–2026)
      </li>

      <li>
        <strong>🚀 Focus Areas:</strong> Artificial Intelligence, Machine
        Learning, Data Analytics, Data Science, NLP, Computer Vision,
        Generative AI
      </li>

      <li>
        <strong>⚡ Tech Stack:</strong> Python, SQL, Pandas, NumPy,
        Scikit-Learn, TensorFlow, OpenAI API, Gemini API, React.js,
        Node.js, MongoDB, Git & GitHub
      </li>
    </ul>
  </div>
</section>


);
}
