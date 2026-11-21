import { useContext ,useState } from "react";
import {userkadata} from  "./contextStudent"
function StudentList() {
    const { usercard, setusercard } = useContext(userkadata);
    const [username,setusername]=useState("")
    const [userfathername,setuserfathername]=useState("")
    const [useraddress,setuseraddress]=useState("");
    const [userimgeurl,setuserimgeurl]=useState("")
    const [useremail,setuseremail]=useState("")
  return (
    <div className="container my-4">
      <div className="form-box">
        <h2 className="text-center mb-4">Student Registration</h2>
        <form onSubmit={(e)=>{
            e.preventDefault();
            const Student={
                username:username,
                fatername:userfathername,
                userkaemail:useremail,
                address:useraddress,
                userkaiamge:userimgeurl
            }
            setusercard([...usercard,Student]);
            setusername("")
setuserfathername("")
setuseremail("")
 setuseraddress("")
 setuserimgeurl("")
            console.log("yaah per sain m form submit kar rahe ahin")
        }}>
          <div className="mb-3">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter student name"
              required
              onChange={(e)=>{
                console.log("yahaa per data name hain")
                setusername(e.target.value);
              }}
              value={username}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Father Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter father name"
              required
               onChange={(e)=>{
                console.log("yahaa per data father name hain")
                setuserfathername(e.target.value);
              }}
              value={userfathername}
            />
          </div>
           <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email pls"
              required
               onChange={(e)=>{
                console.log("yahaa per data father name hain")
                setuseremail(e.target.value);
              }}
              value={useremail}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter address"
              required
               onChange={(e)=>{
                console.log("yahaa per data  address hain name hain")
                setuseraddress(e.target.value)

              }}
              value={useraddress}
            ></textarea> 
          </div>
          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input
              type="url"
              className="form-control"
              placeholder="Enter image URL"
              required
              onChange={(e)=>{
                setuserimgeurl(e.target.value)
              }}
              value={userimgeurl}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
export default StudentList;
