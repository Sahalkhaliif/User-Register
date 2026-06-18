import InfoRow from "./InfoRow";

export default function DisplayInfo({
  submittedData,
  handleBack
}) {
  return (
    <>
      <button onClick={handleBack}>
        Back
      </button>

      <h1>User Info</h1>

      <div className="card">
        <InfoRow
          label="Name"
          value={submittedData.user.name}
        />

        <InfoRow
          label="DOB"
          value={submittedData.user.dob}
        />

        <InfoRow
          label="Address"
          value={submittedData.user.address}
        />

        <InfoRow
          label="Fee"
          value={submittedData.user.fee}
        />
      </div>

      <h1>Children Info</h1>

      {submittedData.children.map(
        (child, index) => (
          <div className="card" key={index}>
            <h3>Child {index + 1}</h3>

            <InfoRow
              label="Name"
              value={child.name}
            />

            <InfoRow
              label="DOB"
              value={child.dob}
            />
          </div>
        )
      )}
    </>
  );
}