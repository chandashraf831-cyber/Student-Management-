
import { useState } from 'react';

function StudentForm({setStudents}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [lastName, setlastName] = useState("");
  const [image, setImage] = useState("");
  const [address, setaddress] = useState("");
  const [Dropdown, setDropdown] = useState("");
  const [phonenumber, setphonenumber] = useState("");

  function student(e) {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter your Firstname");
      return;
    }

    if (lastName.trim() === "") {
      alert("Please enter your lastname");
      return;
    }

    if (image.trim() === "") {
      alert("Please enter image URL");
      return;
    }

    try {
      new URL(image);
    } catch {
      alert("Please enter a valid image URL");
      return;
    }

    if (email.trim() === "") {
      alert("Please enter your email");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    if (address.trim() === "") {
      alert("Please enter your address");
      return;
    }

    if (address.trim().length < 5) {
      alert("Address must be at least 5 characters");
      return;
    }

    if (Dropdown === "") {
      alert("Please select your state");
      return;
    }

    if (phonenumber.trim() === "") {
      alert("Please enter your phone number");
      return;
    }

    if (!/^[0-9]{10}$/.test(phonenumber)) {
      alert("Please enter a valid 10 digit phone number");
      return;
    }

    // Student Object
    let object = {
      name: name,
      lastName: lastName,
      email: email,
      image: image,
      address: address,
      phonenumber: phonenumber,
      Dropdown: Dropdown
    };

    console.log("Student Object:", object);
    setStudents((previousStudents) => [...previousStudents, object]);
    // Clear Form
    setName("");
    setlastName("");
    setEmail("");
    setImage("");
    setaddress("");
    setDropdown("");
    setphonenumber("");
  }

  return (
    <form
      className="needs-validation"
      noValidate
      onSubmit={student}
    >
      <div className="row g-3">

        <div className="col-sm-6">
          <label htmlFor="firstName" className="form-label">
            First Name
          </label>
          <input
            type="text"
            className="form-control"
            id="firstName"
            value={name}
            placeholder="Enter first name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col-sm-6">
          <label htmlFor="lastName" className="form-label">
            Last Name
          </label>
          <input
            type="text"
            className="form-control"
            id="lastName"
            value={lastName}
            placeholder="Enter last name"
            onChange={(e) => setlastName(e.target.value)}
          />
        </div>

        <div className="col-12">
          <label htmlFor="image" className="form-label">
            Image
          </label>
          <input
            type="text"
            className="form-control"
            id="image"
            value={image}
            placeholder="Enter image URL"
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        <div className="col-12">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="col-12">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            type="text"
            className="form-control"
            id="address"
            value={address}
            placeholder="Enter your address"
            onChange={(e) => setaddress(e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="state" className="form-label">
            State
          </label>
          <select
            className="form-select"
            id="state"
            value={Dropdown}
            onChange={(e) => setDropdown(e.target.value)}
          >
            <option value="">Choose...</option>
            <option value="Jharkhand">Jharkhand</option>
            <option value="Bihar">Bihar</option>
            <option value="West Bengal">West Bengal</option>
          </select>
        </div>

        <div className="col-md-6">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            value={phonenumber}
            placeholder="Enter phone number"
            onChange={(e) => setphonenumber(e.target.value)}
          />
        </div>

      </div>

      <hr className="my-4" />

      <button
        className="w-100 btn btn-primary btn-lg"
        type="submit"
      >
        Register Student
      </button>
    </form>
  );
}

export default StudentForm;
