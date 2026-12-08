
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
