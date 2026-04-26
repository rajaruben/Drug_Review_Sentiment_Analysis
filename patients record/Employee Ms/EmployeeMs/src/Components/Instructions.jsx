import React from 'react';
import './Instructions.css';
const Instructions = () => {
  return (
    <div className="container">
      <h1 className="title">Confidential Instructions</h1>
      <div className="instructions">
        <p>
          Before proceeding, please carefully review the following instructions:
        </p>
        <div className="section">
          <h2>Data Collection</h2>
          <p>
            This form collects comprehensive information from patients, including but not limited to:
          </p>
          <ul>
            <li>Demographic details such as age, gender, race, ethnicity, and location.</li>
            <li>Medical history, including pre-existing conditions, surgeries, hospitalizations, allergies, and family medical history.</li>
            <li>Current medications, including prescription drugs, over-the-counter medications, supplements, and herbal remedies.</li>
            <li>Dosage information, frequency of medication usage, and treatment adherence.</li>
            <li>Subjective feedback on prescribed medications, including perceived effectiveness, side effects, changes in symptoms, and overall satisfaction.</li>
            <li>Any additional comments or concerns related to your medical condition or treatment experience.</li>
          </ul>
          <p>
            Your honest and accurate responses are essential for conducting thorough analysis and improving healthcare services.
          </p>
        </div>
        <div className="section">
          <h2>Data Confidentiality</h2>
          <p>
            Protecting your privacy and confidentiality is our top priority. All information provided will be treated with the utmost care and respect for your privacy rights.
          </p>
          <p>
            We use industry-standard security measures to safeguard your data from unauthorized access, disclosure, alteration, or destruction. Any identifiable information collected will be securely stored and encrypted to prevent unauthorized access.
          </p>
        </div>
        <div className="section">
          <h2>Data Usage</h2>
          <p>
            The data collected will be used exclusively for the purpose of conducting drug review sentiment analysis. The analysis aims to:
          </p>
          <ul>
            <li>Evaluate the safety and efficacy of prescribed medications.</li>
            <li>Identify trends in medication usage, side effects, and treatment outcomes.</li>
            <li>Generate insights to improve patient care, medication management, and healthcare policies.</li>
            <li>Contribute to scientific research and medical knowledge in relevant fields.</li>
          </ul>
          <p>
            The results of the analysis may be used in academic publications, medical conferences, regulatory submissions, and healthcare quality improvement initiatives. However, your individual data will never be shared publicly or with any third parties without your explicit consent.
          </p>
        </div>
        <div className="section">
          <h2>Participant Consent</h2>
          <p>
            By proceeding with this form, you acknowledge and consent to the following:
          </p>
          <ul>
            <li>Your participation is entirely voluntary, and you have the right to withdraw from the study at any time without penalty.</li>
            <li>Your decision to participate or not will not affect your medical care or insurance coverage.</li>
            <li>You understand the purpose of the data collection and agree to provide accurate and truthful information to the best of your knowledge.</li>
            <li>You authorize the use of your de-identified data for research, analysis, and publication purposes.</li>
          </ul>
          <p>
            If you have any questions, concerns, or wish to withdraw from the study, please contact our research team at <a href="mailto:research@example.com">research@example.com</a>.
          </p>
        </div>
        <div className="section">
          <h2>Contact Information</h2>
          <p>
            For further assistance or support, please contact our dedicated support team at <a href="mailto:support@example.com">support@example.com</a>. We are here to address any questions or concerns you may have and ensure a positive experience throughout the study.
          </p>
          <h2>Additional Contact</h2>
          <p>
            If you encounter any technical issues or require technical support, please reach out to our technical team at <a href="mailto:techsupport@example.com">techsupport@example.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Instructions;
