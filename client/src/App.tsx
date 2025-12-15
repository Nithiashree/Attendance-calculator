import { useState } from "react";

function App() {
  const [attended, setAttended] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);

  const requiredPercentage = 75;

  const attendancePercentage =
    total > 0 ? (attended / total) * 100 : 0;

  let message = "";

  if (total > 0) {
    if (attendancePercentage >= requiredPercentage) {
      message = "✅ You are safe. Attendance requirement met.";
    } else {
      const requiredFraction = requiredPercentage / 100;
      const classesNeeded = Math.ceil(
        (requiredFraction * total - attended) / (1 - requiredFraction)
      );

      message = `⚠️ You need to attend ${classesNeeded} more classes to reach ${requiredPercentage}% attendance.`;
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Attendance Calculator</h1>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Classes Attended:
          <br />
          <input
            type="number"
            value={attended}
            onChange={(e) => setAttended(Number(e.target.value))}
          />
        </label>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Total Classes:
          <br />
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
          />
        </label>
      </div>

      <h2>
        Attendance: {attendancePercentage.toFixed(2)}%
      </h2>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
