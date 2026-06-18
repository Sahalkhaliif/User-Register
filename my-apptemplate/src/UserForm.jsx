import { useState } from "react";

export default function UserForm({ setSubmittedData }) {
  const [user, setUser] = useState({
    name: "",
    dob: "",
    address: "",
    fee: ""
  });

  const [children, setChildren] = useState([
    { name: "", dob: "" }
  ]);

  function handleUserChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  function handleChildChange(index, e) {
    const copy = [...children];
    copy[index][e.target.name] = e.target.value;
    setChildren(copy);
  }

  function addChild() {
    setChildren([
      ...children,
      {
        name: "",
        dob: ""
      }
    ]);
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

      <br />

      <input
        type="date"
        name="dob"
        onChange={handleUserChange}
      />

      <br />

      <input
        type="text"
        name="address"
        placeholder="Address"
        onChange={handleUserChange}
      />

      <br />

      <input
        type="number"
        name="fee"
        placeholder="Fee"
        onChange={handleUserChange}
      />

      <h2>Children</h2>

      {children.map((child, index) => (
        <div key={index}>
          <h3>Child {index + 1}</h3>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={(e) =>
              handleChildChange(index, e)
            }
          />

          <input
            type="date"
            name="dob"
            onChange={(e) =>
              handleChildChange(index, e)
            }
          />
        </div>
      ))}

      <button type="button" onClick={addChild}>
        Add Child
      </button>

      <br />
      <br />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}