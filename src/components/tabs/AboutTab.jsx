import React from "react";
import "../../styles/markdown.css";

export default function AboutTab() {
return ( <div className="md"> <h2 className="md__title">💡 About</h2>


  <p className="md__text">
    I am a B.Tech Computer Science student at Bennett University (CGPA: 9.12)
    with a strong interest in Artificial Intelligence, Machine Learning,
    Data Science, Data Analytics, and Generative AI. I enjoy extracting
    meaningful insights from data, building predictive machine learning models,
    and developing intelligent applications using Python, SQL, NLP, and modern
    AI technologies while leveraging my software engineering and full-stack
    development background.
  </p>

  <h3 className="md__subtitle">🔧 Tech Stack</h3>
  <ul className="md__list">
    <li>
      <strong>Languages:</strong> Python, SQL, JavaScript, C++, C#
    </li>

    <li>
      <strong>Data Analytics:</strong> Data Cleaning, Data Analysis,
      Data Visualization, Exploratory Data Analysis (EDA), Statistics
    </li>

    <li>
      <strong>Data Science:</strong> Pandas, NumPy, Matplotlib, Seaborn
    </li>

    <li>
      <strong>Machine Learning:</strong> Scikit-Learn, Random Forest,
      Classification, Regression, Feature Engineering, Model Evaluation
    </li>

    <li>
      <strong>Deep Learning:</strong> TensorFlow, Keras, CNN,
      Neural Networks
    </li>

    <li>
      <strong>AI:</strong> Generative AI, LLMs, OpenAI API,
      Gemini API, NLP, Computer Vision
    </li>

    <li>
      <strong>Backend:</strong> Node.js, Express.js, REST APIs
    </li>

    <li>
      <strong>Databases:</strong> MongoDB, SQL
    </li>

    <li>
      <strong>Tools:</strong> Git, GitHub, Jupyter Notebook,
      Postman, Cloudinary, Vercel
    </li>
  </ul>

  <h3 className="md__subtitle">📍 Education</h3>

  <p className="md__text">
    Bachelor of Technology in Computer Science and Engineering
    (2022–2026), Bennett University.
  </p>
</div>


);
}
