import { useState } from "react";
import UserForm from "./UserForm";
import DisplayInfo from "./DisplayInfo";

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <>
      {!submittedData ? (
        <UserForm setSubmittedData={setSubmittedData} />
      ) : (
        <DisplayInfo
          submittedData={submittedData}
          handleBack={() => setSubmittedData(null)}
        />
      )}
    </>
  );
}

export default App;