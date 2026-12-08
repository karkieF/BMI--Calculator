# Ex06 - BMI Calculator using React
# Date: 08/12/26

## AIM

To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that accepts height and weight as input, calculates BMI, and displays the corresponding health category.

## DESCRIPTION

This project is a BMI Calculator developed using React and Vite. It allows users to enter their height and weight and calculates their Body Mass Index. It displays the BMI value along with the health category.

## CONCEPTS USED

- React Components
- React Hooks (`useState`)
- React Router DOM
- `useNavigate()`
- `useLocation()`
- Event Handling
- Conditional Rendering
- URL Query Parameters

## FEATURES

- Home page with navigation.
- Accepts height in centimetres.
- Accepts weight in kilograms.
- Validates user input.
- Calculates BMI automatically.
- Displays BMI value and health category.
- Provides an option to calculate again.

## BMI FORMULA

BMI = Weight (kg) / Height (m)²

## BMI CATEGORIES

| BMI Range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25 – 29.9 | Overweight |
| 30 and above | Obese |

## PROGRAM:
main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);


```
App.jsx
```

import { useState } from "react";
import {
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";

// Home Component
function Home() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function calculateBMI(e) {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      return;
    }

    if (h > 300 || w > 500) {
      setError("Please enter realistic height and weight values.");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>BMI Calculator</h1>
        <p style={styles.subtitle}>
          Calculate your Body Mass Index
        </p>

        <form onSubmit={calculateBMI}>
          <label style={styles.label}>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            style={styles.input}
          />

          {error && (
            <p style={styles.error}>{error}</p>
          )}

          <button type="submit" style={styles.button}>
            Calculate BMI
          </button>
        </form>
      </div>
    </div>
  );
}

// Result Component
function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  if (!height || !weight || height <= 0 || weight <= 0) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2>Invalid Details</h2>
          <p>Please enter your height and weight again.</p>
          <button
            style={styles.button}
            onClick={() => navigate("/")}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let category = "";
  let message = "";

  if (bmi < 18.5) {
    category = "Underweight";
    message = "You are below the normal BMI range.";
  } else if (bmi < 25) {
    category = "Normal";
    message = "You are in the normal BMI range.";
  } else if (bmi < 30) {
    category = "Overweight";
    message = "You are above the normal BMI range.";
  } else {
    category = "Obese";
    message = "Your BMI is in the obese range.";
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Your BMI Result</h1>

        <h2 style={styles.bmiValue}>
          {bmi.toFixed(2)}
        </h2>

        <h2 style={styles.category}>{category}</h2>

        <p style={styles.subtitle}>{message}</p>

        <p>Height: {height} cm</p>
        <p>Weight: {weight} kg</p>

        <button
          style={styles.button}
          onClick={() => navigate("/")}
        >
          Calculate Again
        </button>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

// Inline CSS Styles
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    padding: "20px"
  },

  card: {
    width: "100%",
    maxWidth: "400px",
    padding: "30px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  heading: {
    color: "#2563eb",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#64748b",
    marginBottom: "25px"
  },

  label: {
    display: "block",
    textAlign: "left",
    marginBottom: "8px",
    fontWeight: "bold",
    color: "#334155"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    boxSizing: "border-box",
    fontSize: "16px"
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "15px"
  },

  error: {
    color: "red",
    fontSize: "14px"
  },

  bmiValue: {
    fontSize: "42px",
    color: "#2563eb",
    margin: "20px 0"
  },

  category: {
    color: "#16a34a"
  }
};

export default App;


```

App.css

```

body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  background: #f5f5f5;
}

.container {
  max-width: 400px;
  margin: 50px auto;
  padding: 2rem;
  background: white;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

h1, h2 {
  margin-bottom: 1rem;
  color: #333;
}

p {
  color: #555;
  margin: 15px 0;
}

input {
  width: 90%;
  padding: 10px;
  margin: 0.5rem 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  box-sizing: border-box;
}

.btn {
  display: inline-block;
  padding: 10px 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 1rem;
  text-decoration: none;
  font-size: 16px;
}

.btn:hover {
  background: #0056b3;
}

.error {
  color: red;
  margin-top: 0.5rem;
}

.back-link {
  display: inline-block;
  margin-top: 20px;
  color: #007bff;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

@media (max-width: 500px) {
  .container {
    width: 85%;
    padding: 1.5rem;
    box-sizing: border-box;
  }
}


```
## OUTPUT
<img width="1913" height="1022" alt="image" src="https://github.com/user-attachments/assets/d451c7fb-105a-4a11-9419-0f846960a34b" />

## HOW TO RUN

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/BMI-Calculator.git
   ```

2. Navigate to the project folder:

   ```bash
   cd BMI-Calculator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the localhost URL displayed in the terminal.

## RESULT

Thus, the BMI Calculator application was successfully developed using React and Vite. It accepts height and weight, calculates the BMI, and displays the corresponding health category.
