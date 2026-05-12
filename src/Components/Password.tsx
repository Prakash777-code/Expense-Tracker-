import { useState } from "react";
//import "./Toggle.css";

function GeneratePassword() {
  const [length, seLength] = useState(8);
  const [isNumber, setIsNumber] = useState(false);
  const [isChar, setIsChar] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  function generatePassword() {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (isNumber) {
      chars += "0123456789";
    }

    if (isChar) {
      chars += "!@#$%^&*()";
    }

    let pass = "";

    for (let i = 0; i < length; i++) {
      let random = Math.floor(Math.random() * chars.length);
      pass += chars[random];
    }

    setPassword(pass)

    if (pass.length > 7 && isNumber && isChar) {
      setStrength("Strong Password");
    } else if (pass.length > 7 && isNumber) {
      setStrength("Medium");
    } else if (pass.length > 7 && isChar) {
      setStrength("Medium");
    } else if (isNumber) {
      setStrength("Normal");
    } else if (isChar) {
      setStrength("Normal");
    } else {
      setStrength("Weak");
    }
  }

  return (
    <div className="body">
      <h1>{password}</h1>
      <button className="round" onClick={generatePassword}>
        Generate
      </button>
      <br />
      <h1>{strength}</h1>

      <label>
        Length:
        <input
          className="style"
          type="number"
          value={length}
          min="4"
          max="20"
          onChange={(e) => seLength(Number(e.target.value))}
        />
      </label>
      <label>
        <input
          className="style"
          type="checkbox"
          checked={isNumber}
          onChange={() => setIsNumber(!isNumber)}
        />
        Include numbers
      </label>
      <br />

      <label>
        <input
          className="style"
          type="checkbox"
          checked={isChar}
          onChange={() => setIsChar(!isChar)}
        />
        Include special chars
      </label>
    </div>
  );
}

export default GeneratePassword;
