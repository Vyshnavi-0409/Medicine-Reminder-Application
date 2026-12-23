
import { useState, useEffect, useRef } from "react";
import API from "./api";
import Login from "./Login";
import Signup from "./Signup";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [currentUser, setCurrentUser] = useState(null);

  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [medicines, setMedicines] = useState([]);

  const notifiedRef = useRef(new Set());

  // SIGNUP
  const handleSignup = async (name, email, password) => {
    try {
      const response = await API.post("/auth/signup", {
        name,
        email,
        password
      });

      alert(response.data.message);
      setPage("login");

    } catch (error) {
      alert(
        error.response?.data?.message || "Signup failed"
      );
    }
  };

  // LOGIN
  const handleLogin = async (email, password) => {
    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      setCurrentUser(response.data.user);
      setPage("dashboard");

      alert("Login successful!");

    } catch (error) {
      alert(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  // GET MEDICINES
  const getMedicines = async () => {
    try {
      const response = await API.get("/medicines");
      setMedicines(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (page !== "dashboard") return;

    getMedicines();

    const interval = setInterval(getMedicines, 60000);

    return () => clearInterval(interval);
  }, [page]);

  // MEDICINE REMINDER
  useEffect(() => {
    if (page !== "dashboard") return;

    const checkMedicineTime = () => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);

      medicines.forEach((medicine) => {
        const key = `${medicine._id}-${now.toDateString()}-${currentTime}`;

        if (
          medicine.time === currentTime &&
          !notifiedRef.current.has(key)
        ) {
          notifiedRef.current.add(key);
          alert(`Reminder: ${medicine.medicineName}`);
        }
      });
    };

    const timer = setInterval(checkMedicineTime, 10000);

    return () => clearInterval(timer);
  }, [medicines, page]);

  // ADD MEDICINE
  const addMedicine = async (e) => {
    e.preventDefault();

    try {
      await API.post("/medicines/add", {
        medicineName,
        dosage,
        time
      });

      alert("Medicine added successfully!");

      setMedicineName("");
      setDosage("");
      setTime("");

      getMedicines();

    } catch (error) {
      alert("Error adding medicine");
    }
  };

  // DELETE MEDICINE
  const deleteMedicine = async (id) => {
    try {
      await API.delete(`/medicines/${id}`);

      alert("Medicine deleted successfully!");

      getMedicines();

    } catch (error) {
      alert("Error deleting medicine");
    }
  };

  // UPDATE MEDICINE
  const updateMedicine = async (id) => {
    const newDosage = prompt("Enter new dosage:");
    const newTime = prompt("Enter new time (HH:MM):");

    if (!newDosage || !newTime) return;

    try {
      await API.put(`/medicines/${id}`, {
        dosage: newDosage,
        time: newTime
      });

      alert("Medicine updated successfully!");

      getMedicines();

    } catch (error) {
      alert("Error updating medicine");
    }
  };

  // LOGIN PAGE
  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onSignupClick={() => setPage("signup")}
      />
    );
  }

  // SIGNUP PAGE
  if (page === "signup") {
    return (
      <Signup
        onSignup={handleSignup}
        onBack={() => setPage("login")}
      />
    );
  }

  // DASHBOARD
  return (
    <div className="dashboard">

      <header className="header">
        <div className="brand">
          <span className="brand-icon">💜</span>

          <div>
            <h1>Medicine Reminder</h1>
            <p>Take your medicine on time, live healthier ❤️</p>
          </div>
        </div>

        <div className="date-box">
          📅 {new Date().toLocaleDateString()}

          <button
            onClick={() => {
              setCurrentUser(null);
              setMedicines([]);
              setPage("login");
            }}
            style={{
              marginLeft: "15px",
              padding: "9px 14px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <section className="hero">

        <div className="hero-text">
          <h2>Your Health, Our Priority 💜</h2>
          <p>Set reminders, never miss your medicine!</p>
          {currentUser && <p>Welcome, {currentUser.name}!</p>}
        </div>

        <div className="stats">

          <div className="stat-card">
            <span>💊</span>
            <h2>{medicines.length}</h2>
            <p>Total Medicines</p>
          </div>

          <div className="stat-card">
            <span>🔔</span>
            <h2>{medicines.length}</h2>
            <p>Scheduled Reminders</p>
          </div>

          <div className="stat-card">
            <span>✅</span>
            <h2>Active</h2>
            <p>App Status</p>
          </div>

        </div>
      </section>

      <section className="add-section">

        <div className="section-title">
          <span>➕</span>
          <h2>Add Medicine</h2>
        </div>

        <form onSubmit={addMedicine}>

          <div className="form-group">
            <label>Medicine Name</label>

            <input
              type="text"
              placeholder="Enter medicine name"
              value={medicineName}
              onChange={(e) => setMedicineName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Dosage</label>

            <input
              type="text"
              placeholder="Enter dosage"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Reminder Time</label>

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <button className="add-button" type="submit">
            ➕ Add Medicine
          </button>

        </form>

        <div className="health-message">
          <span>💜</span>
          <h2>Healthy Life</h2>
          <h2>Happy Life</h2>
          <p>♡ Stay Healthy ♡</p>
        </div>

      </section>

      <section className="list-section">

        <div className="list-heading">
          <h2>📋 Medicine List</h2>
          <button onClick={getMedicines}>↻ Refresh</button>
        </div>

        {medicines.length === 0 ? (
          <p className="empty-message">
            No medicines added yet. Add your first medicine!
          </p>
        ) : (
          medicines.map((medicine) => (

            <div className="medicine" key={medicine._id}>

              <div className="medicine-icon">💊</div>

              <div className="medicine-info">
                <h3>{medicine.medicineName}</h3>
                <p>Dosage: {medicine.dosage}</p>
                <p>⏰ Time: {medicine.time}</p>
              </div>

              <div className="medicine-actions">

                <button
                  className="edit-button"
                  onClick={() => updateMedicine(medicine._id)}
                >
                  ✏️ Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteMedicine(medicine._id)}
                >
                  🗑 Delete
                </button>

              </div>
            </div>

          ))
        )}

      </section>

      <footer>
        💜 Medicine Reminder · Stay Healthy, Stay Happy!
      </footer>

    </div>
  );
}

export default App;
