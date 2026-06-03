import React, { useEffect, useState } from "react";
import { addStudent, updateStudent } from "../studentservice";

const StudentForm = ({
  selectedStudent,
  setSelectedStudent,
}) => {
  const [studentform, setStudentForm] = useState({
    sid: "",
    name: "",
    age: "",
    course: "",
  });

  useEffect(() => {
    if (selectedStudent) {
      setStudentForm(selectedStudent);
    }
  }, [selectedStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedStudent) {
      updateStudent(selectedStudent.id, studentform)
        .then(() => {
          alert("Student Updated");

          setSelectedStudent(null);

          setStudentForm({
            sid: "",
            name: "",
            age: "",
            course: "",
          });
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      addStudent(studentform)
        .then(() => {
          alert("Student Added");

          setStudentForm({
            sid: "",
            name: "",
            age: "",
            course: "",
          });
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudentForm({
      ...studentform,
      [name]: value,
    });
  };

  return (
    <div>
      <center>
        <form onSubmit={handleSubmit}>
          Enter ID :
          <input
            type="text"
            name="sid"
            value={studentform.sid}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          Enter NAME :
          <input
            type="text"
            name="name"
            value={studentform.name}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          Enter AGE :
          <input
            type="number"
            name="age"
            value={studentform.age}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          Enter COURSE :
          <input
            type="text"
            name="course"
            value={studentform.course}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <button type="submit">
            {selectedStudent
              ? "Update Student"
              : "Add Student"}
          </button>
        </form>
      </center>
    </div>
  );
};

export default StudentForm;