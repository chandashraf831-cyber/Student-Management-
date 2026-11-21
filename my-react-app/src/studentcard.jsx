import { useContext } from "react";
import {userkadata} from  "./contextStudent"
function Studentcard() {
    const data=useContext(userkadata)
    console.log("chaloo dethe user kain data kaian under kya hian bhai ok")
    console.log(data)
   const datahain=data.usercard;
   console.log(datahain)
   const result = datahain.map((userkainformation) => {
    // yahan code likhna hai
     return( <div className="col">
          <div className="card h-100 shadow-sm">
            <img
              src={userkainformation.userkaiamge}
              className="card-img-top image"
              alt={userkainformation.username}
              style={{
                height: "170px",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />

            <div className="card-body text-center">
              <h4 className="card-title">{userkainformation.username}</h4>
              <p className="card-text mb-1">
                <strong>Father:</strong>{userkainformation.fatername}
              </p>
              <p className="card-text mb-1">
                <strong>Email:</strong>{userkainformation.userkaemail}
              </p>
              <p className="card-text text-muted">{userkainformation.address}</p>
            </div>
          </div>
        </div>)
});
  return (
    <div className="container my-4">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {/* Second Card */}
{result}
      </div>
    </div>
  );
}
export default Studentcard;
