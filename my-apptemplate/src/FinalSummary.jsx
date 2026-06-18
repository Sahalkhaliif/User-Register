export default function FinalSummary({ data }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Registration Completed</h2>

      <p>You have successfully submitted the following information:</p>

      {/* USER SUMMARY */}
      <div style={card}>
        <h3>User Summary</h3>
        <p><b>Name:</b> {data.name}</p>
        <p><b>DOB:</b> {data.dob}</p>
        <p><b>Address:</b> {data.address}</p>
        <p><b>Fee:</b> {data.fee}</p>
      </div>

      {/* CHILD SUMMARY */}
      <div style={card}>
        <h3>Children Summary</h3>
        <p>Total Children: {data.children.length}</p>

        {data.children.map((child, i) => (
          <div key={i} style={childCard}>
            <p><b>{child.name}</b></p>
            <p>DOB: {child.dob || "Not provided"}</p>
          </div>
        ))}
      </div>

      {/* WHAT WAS DONE */}
      <div style={card}>
        <h3>What was done</h3>
        <ul>
          <li>User information was collected</li>
          <li>Children were added dynamically</li>
          <li>All data was displayed in cards</li>
          <li>Registration completed successfully</li>
        </ul>
      </div>
    </div>
  );
}

const card = {
  border: "1px solid #ddd",
  padding: "15px",
  marginTop: "15px",
  borderRadius: "10px",
  backgroundColor: "#f9f9f9"
};

const childCard = {
  padding: "10px",
  marginTop: "8px",
  border: "1px solid #ccc",
  borderRadius: "6px"
};