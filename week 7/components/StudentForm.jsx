import { useState, useContext } from "react";
import StudentContext from "../StudentContext";

function StudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("Computer Science");
  const [error, setError] = useState("");

  const { students, setStudents } = useContext(StudentContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      course: course,
      enrolledDate: new Date().toISOString().split('T')[0]
    };

    setStudents([newStudent, ...students]);
    setName("");
    setEmail("");
    setCourse("Computer Science");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {error && (
        <div style={{ color: "var(--danger)", backgroundColor: "var(--danger-bg)", padding: "0.75rem", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
          {error}
        </div>
      )}

      <div className="form-group">
        <label className="form-label" htmlFor="student-name">Full Name</label>
        <input
          id="student-name"
          type="text"
          className="input-field"
          value={name}
          placeholder="e.g. Liam Johnson"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="student-email">Email Address</label>
        <input
          id="student-email"
          type="email"
          className="input-field"
          value={email}
          placeholder="e.g. liam@university.edu"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="student-course">Course of Study</label>
        <select
          id="student-course"
          className="select-field"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Computer Science">Computer Science</option>
          <option value="Artificial Intelligence">Artificial Intelligence</option>
          <option value="Data Science">Data Science</option>
          <option value="Cyber Security">Cyber Security</option>
          <option value="Software Engineering">Software Engineering</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem" }}>
        <span>Register Student</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
    </form>
  );
}

export default StudentForm;
