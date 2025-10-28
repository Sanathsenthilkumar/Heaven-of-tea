import React, { useEffect, useState } from 'react';
import classes from './SurveyData.module.css';
import axios from 'axios';

const SurveyDashboard = () => {
  const [surveyData, setSurveyData] = useState({
    totalSurveys: 0,
    referralSources: [],
    teaFrequency: {},
    choiceFactors: [],
    purchased: { yes: 0, no: 0 },
    feedback: []
  });

  useEffect(() => {
  axios.get('http://localhost:3000/surveyInsights', { withCredentials: true })
    .then(res => setSurveyData(res.data))
    .catch(err => console.error("Error fetching survey insights:", err));
  }, []);

  return (
    <div className={classes.surveyDashboard}>
      <h2>Survey Insights</h2>
      <div className={classes.surveyGrid}>
        <div className={classes.card}>
          <h3>Total Surveys</h3>
          <p>{surveyData.totalSurveys}</p>
        </div>

        <div className={classes.card}>
          <h3>Top Referral Sources</h3>
          <ul>
            {surveyData.referralSources.map((src, index) => (
              <li key={index}>{src.source}: {src.percentage}%</li>
            ))}
          </ul>
        </div>

        <div className={classes.card}>
          <h3>Tea Drinking Frequency</h3>
          <ul>
            {Object.entries(surveyData.teaFrequency).map(([label, value]) => (
              <li key={label}>{label}: {value}%</li>
            ))}
          </ul>
        </div>

        <div className={classes.card}>
          <h3>Factors in Tea Choice</h3>
          <ul>
            {surveyData.choiceFactors.map((factor, index) => (
              <li key={index}>{factor.label}: {factor.percentage}%</li>
            ))}
          </ul>
        </div>

        <div className={classes.card}>
          <h3>Purchase History</h3>
          <p>Yes: {surveyData.purchased.yes}% | No: {surveyData.purchased.no}%</p>
        </div>

        <div className={classes.card}>
          <h3>Recent Feedback</h3>
          <ul className={classes.feedbackList}>
            {surveyData.feedback.slice(0, 5).map((comment, index) => (
              <li key={index}>&ldquo;{comment}&rdquo;</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SurveyDashboard;
