import React from 'react'
import classes from './Survey_body.module.css'
import Survey_form from './Survey_form.jsx'

const Survey_body = () => {
  return (
    <section>
        <div className={classes.surveyBody}>
          <Survey_form/>
        </div>
    </section>
  )
}

export default Survey_body
