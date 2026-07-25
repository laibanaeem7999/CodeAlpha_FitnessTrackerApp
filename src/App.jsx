import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activities, setActivities] = useState(() => {
    const savedActivities = localStorage.getItem("activities");
    return savedActivities ? JSON.parse(savedActivities) : [];
  });

  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  
  // Added goal state (defaulted to 10000)
  const [goal, setGoal] = useState(" ");

  // Fixed typo: "activaities" -> "activities"
  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  const totalSteps = activities.reduce(
    (sum, activity) => sum + Number(activity.steps),
    0
  );

  const totalCalories = activities.reduce(
    (sum, activity) => sum + Number(activity.calories),
    0
  );

  const stepGoal = Number(goal) || 10000;
  const progress = Math.min((totalSteps / stepGoal) * 100, 100);

  const addActivity = () => {
    if (!exercise || !duration || !steps || !calories) {
      alert("Please fill all fields.");
      return;
    }

    const newActivity = {
      exercise,
      duration,
      steps,
      calories,
    };

    setActivities((prevActivities) => [...prevActivities, newActivity]);

    setExercise("");
    setDuration("");
    setSteps("");
    setCalories("");
  };

  return (
    <div className="container">
      <h1>Fitness Tracker</h1>
      <p>Track your daily fitness activities.</p>

      {/* Set Daily Step Goal */}
      <h2>Set Daily Step Goal</h2>
      <input
        type="number"
        placeholder="Enter your daily step goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <hr />

      {/* Add Activity Section */}
      <h2>Add New Activity</h2>
      <input
        type="text"
        placeholder="Exercise Type"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <input
        type="number"
        placeholder="Steps"
        value={steps}
        onChange={(e) => setSteps(e.target.value)}
      />

      <input
        type="number"
        placeholder="Calories Burned"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />

      <button onClick={addActivity}>Add Activity</button>

      <hr />

      {/* Summary Section */}
      <h2>Daily Summary</h2>
      <h3>Daily Step Goal</h3>

      <div
        style={{
          width: "100%",
          backgroundColor: "#ddd",
          borderRadius: "10px",
          height: "20px",
          marginBottom: "10px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            backgroundColor: "green",
            height: "100%",
            borderRadius: "10px",
          }}
        ></div>
      </div>

      <p>{progress.toFixed(0)}% Completed</p>
      <p><strong>Total Steps:</strong> {totalSteps}</p>
      <p><strong>Total Calories Burned:</strong> {totalCalories}</p>

      <hr />

      {/* Today's Activities List */}
      <h2>Today's Activities</h2>
      {activities.length === 0 ? (
        <p>No activities added yet.</p>
      ) : (
        activities.map((activity, index) => (
          <div key={index} className="activity-card">
            <p><strong>Exercise:</strong> {activity.exercise}</p>
            <p><strong>Duration:</strong> {activity.duration} minutes</p>
            <p><strong>Steps:</strong> {activity.steps}</p>
            <p><strong>Calories:</strong> {activity.calories}</p>
            <button
              onClick={() => {
                const updatedActivities = activities.filter(
                  (_, i) => i !== index
                );
                setActivities(updatedActivities);
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;