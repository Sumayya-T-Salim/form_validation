import { useState } from "react";
import RegForm from "../RegForm";

function Functionality() {
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");


  function handleSubmit(e) {
    e.preventDefault();

    const username = e.target.username.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    let hasError = false;


    if (!username) {
      setUsernameError("Username is required");
      hasError = true;
    } else {
      setUsernameError("");
    }


    if (!email) {
      setEmailError("Email is required");
      hasError = true;
    } else if (!email.includes("@")) {
      setEmailError("Invalid email format");
      hasError = true;
    } else {
      setEmailError("");
    }


    if (!password) {
      setPasswordError("Password is required");
      hasError = true;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      hasError = true;
    } else {
      setPasswordError("");
    }

    
    if (!hasError) {
      setSuccessMsg("Form submitted successfully!");
    } else {
      setSuccessMsg("");
    }
  }


  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "username" && value) setUsernameError("");
    if (name === "email" && value) setEmailError("");
    if (name === "password" && value) setPasswordError("");
  }


  function checkEmail(e) {
    const email = e.target.value;

    if (email && !email.includes("@")) {
      setEmailError("Invalid email format");
    }
  }

  return (
    <RegForm
      handleSubmit={handleSubmit}
      handleChange={handleChange}
      checkEmail={checkEmail}
      usernameError={usernameError}
      emailError={emailError}
      passwordError={passwordError}
      successMsg={successMsg}
    />
  );
}

export default Functionality;