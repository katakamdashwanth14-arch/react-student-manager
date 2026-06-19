import { useState } from "react";
import StudentContext from "./StudentContext";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const initialStudents = [
  { id: 1, name: "Alexander Wright", email: "alexander@mit.edu", course: "Computer Science", enrolledDate: "2026-02-15" },
  { id: 2, name: "Sophia Chen", email: "sophia.chen@stanford.edu", course: "Artificial Intelligence", enrolledDate: "2026-03-10" },
  { id: 3, name: "Marcus Thompson", email: "m.thompson@harvard.edu", course: "Data Science", enrolledDate: "2026-04-01" }
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  // Count unique courses
  const uniqueCourses = new Set(students.map(s => s.course)).size;

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      {/* App Header Section */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-logo">E</div>
          <div className="brand-title">
            <h1>EduFlow</h1>
            <span className="brand-subtitle">Student Admin Console</span>
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-badge">
            <span className="stat-value">{students.length}</span>
            <span className="stat-label">Total Students</span>
          </div>
          <div className="stat-badge">
            <span className="stat-value">{uniqueCourses}</span>
            <span className="stat-label">Courses Active</span>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="main-layout">
        {/* Left Side: Form Container */}
        <section className="glass-card">
          <h2 className="card-title">Enroll Student</h2>
          <StudentForm />
        </section>

        {/* Right Side: List Container */}
        <section className="glass-card">
          <StudentList />
        </section>
      </main>
    </StudentContext.Provider>
  );
}

export default App;
