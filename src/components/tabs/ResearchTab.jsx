import React from "react";
import "../../styles/markdown.css";

export default function ResearchTab() {
return ( <div className="md"> <h2 className="md__title">🔬 Research</h2>


  <div className="md__project">
    <h4>Heart Rate Variability Using PPG</h4>

    <p className="md__text">
      Applied Machine Learning and Deep Learning techniques on PPG signals
      to analyze Heart Rate Variability and identify myocardial infarction indicators.
    </p>

    <ul className="md__list">
      <li>PPG Signal Processing</li>
      <li>1D-CNN Models</li>
      <li>Random Forest Classification</li>
      <li>Healthcare AI Research</li>
    </ul>
  </div>
</div>


);
}

