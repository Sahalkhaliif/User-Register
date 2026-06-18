import { useState } from "react";
import UserForm from "./UserForm";
import DisplayInfo from "./DisplayInfo"; 

export default function App() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <div style={{ 
      display: "flex", 
      gap: "40px", 
      padding: "20px",
      alignItems: "flex-start" 
    }}>
   
      <div style={{ flex: 1 }}>
        <UserForm setSubmittedData={setSubmittedData} />
      </div>

      
      <div style={{ flex: 1, borderLeft: "1px solid #ccc", paddingLeft: "40px" }}>
        {submittedData ? (
          <DisplayInfo data={submittedData} setSubmittedData={setSubmittedData} />
        ) : (
          <div>
            <h2>User Info</h2>
            <p>Fadlan form-ka buuxi oo taabo Submit si ay xogtu halkan ugu soo baxdo.</p>
          </div>
        )}
      </div>
    </div>
  );
}