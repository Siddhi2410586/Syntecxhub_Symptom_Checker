import React, { useState } from 'react';
import './App.css';

function App() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult] = useState(null);

  const symptoms = [
    'Fever', 'Cough', 'Headache', 'Sore Throat', 'Fatigue', 
    'Body Aches', 'Runny Nose', 'Shortness of Breath', 'Nausea', 'Loss of Taste'
  ];

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const checkSymptoms = () => {
    if (selectedSymptoms.length === 0) {
      setResult({ message: 'Please select at least one symptom', severity: 'none' });
      return;
    }

    const serious = ['Shortness of Breath', 'Chest Pain'];
    const hasSerious = selectedSymptoms.some(s => serious.includes(s));

    if (hasSerious || selectedSymptoms.length >= 5) {
      setResult({ 
        message: 'Your symptoms may need medical attention. Please consult a doctor or visit urgent care.', 
        severity: 'high' 
      });
    } else if (selectedSymptoms.length >= 3) {
      setResult({ 
        message: 'Monitor your symptoms. Rest, hydrate, and consult a doctor if they worsen.', 
        severity: 'medium' 
      });
    } else {
      setResult({ 
        message: 'Your symptoms appear mild. Rest and monitor for changes.', 
        severity: 'low' 
      });
    }
  };

  const resetChecker = () => {
    setSelectedSymptoms([]);
    setResult(null);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Syntecxhub Symptom Checker</h1>
        <p className="subtitle">Select your symptoms to get a basic health assessment</p>
        
        <div className="symptoms-grid">
          {symptoms.map(symptom => (
            <button
              key={symptom}
              className={`symptom-btn ${selectedSymptoms.includes(symptom) ? 'selected' : ''}`}
              onClick={() => toggleSymptom(symptom)}
            >
              {symptom}
            </button>
          ))}
        </div>

        <div className="btn-group">
          <button className="check-btn" onClick={checkSymptoms}>
            Check Symptoms
          </button>
          <button className="reset-btn" onClick={resetChecker}>
            Reset
          </button>
        </div>

        {result && (
          <div className={`result ${result.severity}`}>
            <h3>Result:</h3>
            <p>{result.message}</p>
            <p className="disclaimer">⚠️ This is not medical advice. Always consult a healthcare professional.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;