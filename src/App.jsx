import React, { useState, useMemo } from 'react';
import './App.css'; // Import component-specific styles

// --- Student Data (initial state) ---
const initialStudents = [
  { id: 101, name: "Alice Johnson", isPresent: false },
  { id: 102, name: "Bob Smith", isPresent: true },
  { id: 103, name: "Charlie Brown", isPresent: false },
  { id: 104, name: "Dana Scully", isPresent: true },
  { id: 105, name: "Edward Norton", isPresent: false },
];

function AttendanceTracker() {
  const [students, setStudents] = useState(initialStudents);

  // --- Event Handler: Toggles the 'isPresent' status of a student ---
  const handleAttendanceChange = (studentId) => {
    // 1. Use the state setter function (setStudents) to update the state
    // 2. Map over the students to create a NEW array (immutability)
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent } // Create a NEW object for the target student
          : student
      )
    );
  };

  // --- Dynamic Count: Calculate the total present students ---
  // useMemo calculates this value ONLY when the 'students' array changes.
  const presentCount = useMemo(() => {
    return students.filter(student => student.isPresent).length;
  }, [students]);

  return (
    <div className="attendance-tracker-container">
      <h1>Class Attendance Tracker</h1>

      {/* --- Dynamic Count Display (Updates automatically) --- */}
      <div className="attendance-summary">
        Total Students: **{students.length}** | Present: <span className="present-count">{presentCount}</span>
      </div>

      {/* --- Student List --- */}
      <ul className="student-list">
        {students.map((student) => (
          <li
            key={student.id}
            className={`student-item ${student.isPresent ? 'present' : 'absent'}`}
          >
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleAttendanceChange(student.id)}
              />
              <span className="student-name">{student.name}</span>
            </label>
            <span className="status-badge">
              {student.isPresent ? '✅ Present' : '❌ Absent'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// In a real Vite project, you would usually rename this function to 'App'
// and export it as the default component:
export default AttendanceTracker;