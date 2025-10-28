import React from 'react';
import classes from './AdminBody.module.css';
import DisplayContainer from './DisplayContainer';
import RemoveContainer from './RemoveContainer';
import styles from '../../global.module.css';
import SurveyData from './SurveyData';

const AdminBody = () => {
  return (
    <div className={classes.adminBodyContainer}>
      <div className={classes.userDataContainer}>
        <div className={`${classes.displayOne} ${styles.borderRadius}`}>
          <DisplayContainer />
        </div>
        <div className={`${classes.displayTwo} ${styles.borderRadius}`}>
          <RemoveContainer />
        </div>
      </div>
      <div className={classes.surveyDataContainer}>
        <SurveyData />
      </div>
    </div>
  );
};

export default AdminBody;
