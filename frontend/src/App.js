import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./api/studentApi";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: string }

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllStudents(search);
      setStudents(res.data.data);
    } catch (err) {
      showMessage("error", "Failed to fetch students. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchStudents();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [fetchStudents]);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3500);
  };

  const handleAddOrUpdate = async (formData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, formData);
        showMessage("success", "Student updated successfully!");
        setEditingStudent(null);
      } else {
        await createStudent(formData);
        showMessage("success", "Student registered successfully!");
      }
      fetchStudents();
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      showMessage("error", msg);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingStudent(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      showMessage("success", "Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      showMessage("error", "Failed to delete student");
    }
  };

  return (
    <div className="App">
      <Navbar />
      <div className="container">
        {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

        <StudentForm
          onSubmit={handleAddOrUpdate}
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />

        <StudentList
          students={students}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          search={search}
          setSearch={setSearch}
        />
      </div>
    </div>
  );
}

export default App;
