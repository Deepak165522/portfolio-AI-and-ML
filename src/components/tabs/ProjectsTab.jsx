import React from "react";
import "../../styles/markdown.css";

export default function ProjectsTab() {
const projects = [
{
title: "Bharatek AI — Generative AI SaaS Platform",
desc: "Built a full-stack Generative AI platform integrating OpenAI GPT and Google Gemini APIs for intelligent conversations, content generation, authentication, subscription management, and AI-powered workflows."
},
{
title: "Heart Rate Variability Using PPG (Research)",
desc: "Analyzed PPG signals using 1D-CNN and Random Forest models to study myocardial infarction indicators and healthcare-focused predictive analytics."
},
{
title: "Customer Churn Prediction",
desc: "Developed a machine learning model using Python, Pandas, and Scikit-Learn to predict customer churn through data preprocessing, feature engineering, model training, and performance evaluation."
},
{
title: "AI Resume Analyzer",
desc: "Built an AI-powered resume analysis system using NLP and LLMs to extract skills, evaluate ATS compatibility, and generate intelligent improvement recommendations."
}
];

return ( <div className="md"> <h2 className="md__title">📁 Projects</h2>


  <div className="md__projects">
    {projects.map((p, idx) => (
      <div className="md__project" key={idx}>
        <h4 className="md__project-title">{p.title}</h4>
        <p className="md__text">{p.desc}</p>
      </div>
    ))}
  </div>
</div>


);
}
