import React from "react";

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
};

const StudentList = ({ students, loading, onEdit, onDelete, search, setSearch }) => {
  return (
    <div className="student-list">
      <div className="list-header">
        <h2>Registered Students ({students.length})</h2>
        <input
          type="text"
          className="search-box"
          placeholder="Search by name, email or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="empty-state">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="empty-state">No students found. Add one using the form above.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>
                    {student.firstName} {student.lastName}
                  </td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{formatDate(student.dob)}</td>
                  <td>{student.gender}</td>
                  <td>{student.course}</td>
                  <td>{student.address || "-"}</td>
                  <td className="actions">
                    <button className="btn btn-small btn-edit" onClick={() => onEdit(student)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-delete"
                      onClick={() => onDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
