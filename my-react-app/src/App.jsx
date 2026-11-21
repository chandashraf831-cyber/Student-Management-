
import "./App.css";
import StudentList from "./Studentlist"
import Studentcard from "./studentcard"
import Userdata from  "./contextStudent"
function App() {
  return (
   <Userdata>
     <StudentList/>
   <Studentcard/>
   </Userdata>
  );
}

export default App;