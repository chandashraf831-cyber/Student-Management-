
function Studentcard({ student }) {
  console.log("Student data:", student);

  return (
    <div className="album py-5 bg-light">
      <div className="container">
        <div className="row">

          {student.map((studentdata, index) => (
            <div className="col-md-4" key={index}>
              <div className="card mb-4 shadow-sm">

                <img
                  className="card-img-top"
                  alt="Student"
                  src={studentdata.image}
                  style={{
                    height: "225px",
                    width: "100%",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body">

                  <h1 className="card-text">
                    {studentdata.name} {studentdata.lastName}
                  </h1>

                  <p>{studentdata.email}</p>
                  <p>{studentdata.address}</p>
                  <p>{studentdata.Dropdown}</p>
                  <p>{studentdata.phonenumber}</p>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Studentcard;
