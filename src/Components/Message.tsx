import { useState } from "react";

function PlayGame() {
  let [message, setMessage] = useState("");
  let [number, storeNumber] = useState("");
  let [isWin, setWin] = useState(false);
  let [attempt, setAttempt] = useState(7);
  const trueNumber = 77;

  function reset() {
    setAttempt((attempt = 7));
  }

  function processNumber() {
    const num = Number(number);
    if (num > 80) {
      setMessage("Its too high");
      setAttempt(attempt - 1);
    } else if (num < 70) {
      setMessage("Its too low");
      setAttempt(attempt - 1);
    } else if (num === trueNumber) {
      setMessage("Correct u guessed right");
      setAttempt((attempt = 0));
      setWin(true);
    } else {
      setMessage("Keep trying ");
      setAttempt(attempt - 1);
    }

    setAttempt((prev) => {
      if (prev <= 1) {
        setMessage("Rehne de tere sa na hopayega");
        return 0;
      }

      return prev - 1;
    });
  }

  return (
    <div>
      <input
        type="number"
        value={number}
        onChange={(e) => storeNumber(e.target.value)}
      />
      <button onClick={processNumber}>Check</button>
      <button onClick={reset}>Reset</button>
      <h1>{message}</h1>
      <h1>Your left chances {attempt}</h1>
      {isWin && (
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZAIZfqGQxdk_Rko64i97op-Kg_GSy2ynoTg&s"
          alt="win"
          width="200"
        />
      )}
    </div>
  );
}





