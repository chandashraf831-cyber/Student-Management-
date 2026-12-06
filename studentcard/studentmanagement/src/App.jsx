import Studentcard from "./studentcard";
import StudentForm from "./studentform";
import  { useState } from 'react';
import "./app.css"
function App() {
  const [students, setStudents] = useState([]);
    console.log("yaha per kuchh jaroor milega",students);
  return (
    <div className="container py-5">
      <div className="text-center bg-primary text-white p-2 rounded-2">
        <h1 className="fw-bold">Student Registration</h1>
        <p>Fill the form and see your student card</p>
      </div>
       <div className="row">

    <div className="col-md-4 form">
      <StudentForm setStudents={setStudents}/>
    </div>

    <div className="col-md-8">
      <Studentcard student={students} />
    </div>

  </div>
    </div>
  );
}

export default App;