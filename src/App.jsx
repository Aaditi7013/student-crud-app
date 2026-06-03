import React, { useState } from "react";
import "./App.css";
import StudentForm from "./components/StudentForm";
import ShowStudent from "./components/ShowStudent";

const App = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div>
      <center>
        <h1>My Student App</h1>
      </center>

      <StudentForm
        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}
      />

      <ShowStudent
        setSelectedStudent={setSelectedStudent}
      />
    </div>
  );
};

export default App;