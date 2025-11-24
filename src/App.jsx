import React, { useState, useEffect } from "react";
import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import User from "./components/UserData";

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">
        React App: Controlled + Uncontrolled + Server Fetch
      </h1>

      <ControlledForm setUser={setUser} />    
      <User user={user} />
      <UncontrolledForm />
    </div>
  );
}

