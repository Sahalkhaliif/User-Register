export default function DisplayInfo({ data }) {
  return (
    <div>
      <h2>User Info</h2>
      <p><strong>Name:</strong> {data.user.name}</p>
      <p><strong>DOB:</strong> {data.user.dob}</p>
      <p><strong>Address:</strong> {data.user.address}</p>
      <p><strong>Fee:</strong> {data.user.fee}</p>

      <h2>Children Info</h2>
      {data.children.length === 0 ? (
        <p>No Child</p>
      ) : (
        data.children.map((child, index) => (
          <div key={index} style={{ borderLeft: "2px solid #ccc", paddingLeft: "10px", marginTop: "10px" }}>
            <h3>Child {index + 1}</h3>
            <p><strong>Name:</strong> {child.name}</p>
            <p><strong>DOB:</strong> {child.dob}</p>
          </div>
        ))
      )}
    </div>
  );
}