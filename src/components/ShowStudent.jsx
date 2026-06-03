import React, { useEffect, useState } from "react";
import { deleteStudentById, showAllStudent } from "../studentservice";

const ShowStudent = ({ setSelectedStudent }) => {
  const [allstudent, setAllStudent] = useState([]);

  useEffect(() => {
    loadallstudent();
  });

  const loadallstudent = () => {
    showAllStudent()
      .then((res) => {
        setAllStudent(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDelete = (id) => {
    deleteStudentById(id)
      .then(() => {
        loadallstudent();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleUpdate = (student) => {
    setSelectedStudent(student);
  };

  return (
    <div>
      <center>
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>AGE</th>
              <th>COURSE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {allstudent.map((s) => (
              <tr key={s.id}>
                <td>{s.sid}</td>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.course}</td>

                <td>
                  <button onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>

                  {" "}

                  <button onClick={() => handleUpdate(s)}>
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
};

export default ShowStudent;