import { useState } from "react";

export default function UserForm({ setSubmittedData }) {
  const [user, setUser] = useState({
    name: "",
    dob: "",
    address: "",
    fee: ""
  });

  const [children, setChildren] = useState([]);
  const [childCount, setChildCount] = useState("");

  function handleUserChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  function handleChildChange(index, e) {
    const copy = [...children];
    copy[index] = {
      ...copy[index],
      [e.target.name]: e.target.value
    };
    setChildren(copy);
  }

  function handleChildCountChange(e) {
    const count = parseInt(e.target.value) || 0;
    setChildCount(e.target.value); 

    const newChildren = Array.from({ length: count }, (_, index) => {
      return children[index] || { name: "", dob: "" };
    });

    setChildren(newChildren);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData({
      user,
      children
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>User Register</h1>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleUserChange}
      />
      <br /><br />

      <input
        type="date"
        name="dob"
        onChange={handleUserChange}
      />
      <br /><br />

      <input
        type="text"
        name="address"
        placeholder="Address"
        onChange={handleUserChange}
      />
      <br /><br />

      <input
        type="number"
        name="fee"
        placeholder="Fee"
        onChange={handleUserChange}
      />

      <h2>Children</h2>

      <label style={{ display: "block", marginBottom: "10px" }}>
        Number of Children: 
        <input
          type="number"
          min="0"
          placeholder="Enter number (e.g., 3)"
          value={childCount}
          onChange={handleChildCountChange}
          style={{ marginLeft: "10px", width: "100px", padding: "5px" }}
        />
      </label>

      {children.length === 0 ? (
        <p>No Child</p>
      ) : (
        children.map((child, index) => (
          <div key={index} style={{ borderLeft: "2px solid #007bff", paddingLeft: "10px", marginBottom: "15px" }}>
            <h3>Child {index + 1}</h3>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={child.name}
              onChange={(e) => handleChildChange(index, e)}
            />
            <br /><br />

            <input
              type="date"
              name="dob"
              value={child.dob}
              onChange={(e) => handleChildChange(index, e)}
            />
            <br /><br />
          </div>
        ))
      )}

      <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
        Submit
      </button>
    </form>
  );
}