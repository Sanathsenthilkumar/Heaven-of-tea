import { React, useState } from 'react'
import classes from './Survey_form.module.css'
import styles from '../../global.module.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Survey_form = () => {
    const[ name,setName ] = useState("");
    const[ age,setAge ] = useState("");
    const[ email,setEmail ] = useState("");
    const[ hearAboutUs,setHearAboutUs ] = useState("");
    const[ drinkFrequency,setDrinkFrequency ] = useState("");
    const[ importantFactors,setImportantFactors ] = useState("");
    const[ purchased,setPurchased ] = useState("");
    const[ feedback,setFeedback ] = useState("");
    const nav = useNavigate();

    const handleSubmit = async (e) => { 
        e.preventDefault();
        const formData = {
            name: name,
            age: age,
            email: email,
            hearAboutUs: hearAboutUs,
            drinkFrequency: drinkFrequency,
            importantFactors: importantFactors,
            purchased: purchased,
            feedback: feedback
        }
        try{
            const res = await axios.post('http://localhost:3000/submitSurvey', formData, { withCredentials: true });
            console.log(res);
            nav("/")
        } catch (err) {
            console.error("Error during survey submission:", err);
        }
    }

  return (
    <section>
        <div className={`${classes.formContainer} ${styles.borderRadius}`}>
            <form>
                <label htmlFor="name" className={classes.label}>Full Name: </label><br />
                <input type="text" name="name" placeholder='Enter your name' className={classes.input} onChange={(e) => setName(e.target.value)} required/><br />

                <label htmlFor="age" className={classes.label}>Age: </label><br />
                <input type="number" name="age" placeholder='Enter your age' className={classes.input} onChange={(e) => setAge(e.target.value)} required/><br />

                <label htmlFor="email" className={classes.label}>Email ID:</label><br />
                <input type="email" name='email' placeholder='Enter your email id' className={classes.input} onChange={(e) => setEmail(e.target.value)} required/><br />

                <label htmlFor="info1" className={classes.label}>How did you hear about us? </label><br />
                <select className={`${classes.select} ${styles.borderRadius}`} onChange={(e) => setHearAboutUs(e.target.value)} >
                <option value=""disabled selected className={classes.input}>select an option</option>
                    <option value="social media" className={classes.input}>Social media</option>
                    <option value="blog" className={classes.input}>Friends</option>
                    <option value="advertisement" className={classes.input}>Advertisement</option>
                    <option value="search" className={classes.input}>I found my way here</option>
                </select><br />

                <div className={classes.radioGroup}>
                    <p className={classes.label}>How often do you drink tea?</p>
                    <label><input type="radio" value="Always" name="info2" onChange={(e) => setDrinkFrequency(e.target.value)} /> Always</label>
                    <label><input type="radio" value="Regularly" name="info2" onChange={(e) => setDrinkFrequency(e.target.value)} /> Regularly</label>
                    <label><input type="radio" value="Occasionally" name="info2" onChange={(e) => setDrinkFrequency(e.target.value)} /> Occasionally</label>
                    <label><input type="radio" value="Rarely" name="info2" onChange={(e) => setDrinkFrequency(e.target.value)} /> Rarely</label>
                </div>

                <div className={classes.radioGroup}>
                    <p className={classes.label}>What factors are most important to you when choosing tea?</p>
                    <label><input type="radio" value="Flavor" name="info3" onChange={(e) => setImportantFactors(e.target.value)} /> Flavor</label>
                    <label><input type="radio" value="Quality" name="info3" onChange={(e) => setImportantFactors(e.target.value)} /> Quality</label>
                    <label><input type="radio" value="Health_Benefits" name="info3" onChange={(e) => setImportantFactors(e.target.value)} /> Health Benefits</label>
                    <label><input type="radio" value="Caffeine_Content" name="info3" onChange={(e) => setImportantFactors(e.target.value)} /> Caffeine Content</label>
                    <label><input type="radio" value="Price" name="info3" onChange={(e) => setImportantFactors(e.target.value)} /> Price</label>
                </div>

                <div className={classes.radioGroup}>
                    <p className={classes.label}>Have you purchased tea from HeavenOfTea?</p>
                    <label htmlFor="Yes"><input type="radio" value='Yes' name='info4'  onChange={(e) => setPurchased(e.target.value)}/> Yes</label>
                    <label htmlFor="No"><input type="radio" value='No' name='info4'  onChange={(e) => setPurchased(e.target.value)}/> No</label>
                </div>

                <label htmlFor="info5" className={classes.label}>What could we do to improve your tea experience?</label>
                <textarea rows="5" cols="30"  className={`${classes.textarea} ${styles.borderRadius}`} placeholder='Write your feedback here..'   onChange={(e) => setFeedback(e.target.value)}></textarea><br />

                <input type="submit" value="Finish your cup" className={`${classes.input} ${styles.borderRadius}`} onClick={handleSubmit}/>
            </form>
        </div>
    </section>
  )
}

export default Survey_form



