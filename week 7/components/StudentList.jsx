import { useContext, useState } from "react";
import StudentContext from "../StudentContext";

function StudentList() {
  const { students, setStudents } = useContext(StudentContext);
  const [searchQuery, setSearchQuery] = useState("");

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Filter students based on search query
  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();
    // Support either old format (string list) or new format (object list)
    if (typeof student === "string") {
      return student.toLowerCase().includes(query);
    }
    return (
      student.name?.toLowerCase().includes(query) ||
      student.course?.toLowerCase().includes(query) ||
      student.email?.toLowerCase().includes(query)
    );
  });

  // Extract student first letter for Avatar
  const getInitials = (name) => {
    if (!name) return "?";
    return name.charAt(0).toUpperCase();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Title & Search bar */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <h2 className="card-title" style={{ borderBottom: "none", paddingBottom: 0 }}>
          <span>Registered Students</span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "normal" }}>
            {filteredStudents.length} of {students.length}
          </span>
        </h2>
        
        <div className="search-container">
          <span className="search-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email or course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Student List View */}
      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h3>No students found</h3>
          <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", maxWidth: "260px" }}>
            {students.length === 0 
              ? "Get started by enrolling a new student on the left panel." 
              : "Try adjusting your search filters to find what you're looking for."}
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Enrolled</th>
                <th style={{ width: "50px", textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                // Support old format strings safely if any
                const isObj = typeof student === "object";
                const id = isObj ? student.id : student;
                const name = isObj ? student.name : student;
                const email = isObj ? student.email : `${name.toLowerCase().replace(/\s+/g, '')}@university.edu`;
                const course = isObj ? student.course : "General Studies";
                const enrolledDate = isObj ? student.enrolledDate : new Date().toISOString().split('T')[0];

                return (
                  <tr key={id}>
                    <td>
                      <div className="student-profile">
                        <div className="student-avatar">
                          {getInitials(name)}
                        </div>
                        <div className="student-info">
                          <span className="student-name">{name}</span>
                          <span className="student-email">{email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="course-badge">{course}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                        {enrolledDate}
                      </span>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <button
                        className="btn btn-danger btn-icon"
                        title="Delete Student"
                        onClick={() => handleDelete(id)}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;
