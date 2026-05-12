import { useState } from "react";

type Bank = {
  balance: number;
};

function Manage() {
  let [balance, setBalance] = useState(0);
  let [Amount, setAmount] = useState("");
  let [message, setMessage] = useState("");

  function deposit() {
    let amount = Number(Amount);
    if (amount > 0) {
      setBalance(balance + amount);
      setMessage(`${amount} deposited!`);
    } else {
      setMessage("Please enter a valid amount");
    }
  }

  function withDraw() {
    let amount = Number(Amount);
    if (amount <=balance) {
      setBalance(balance - amount);
      setMessage(`${amount} withdrawn!`);
    } else {
      setMessage("Please enter a valid amount");
    }
  }

  function check(){
    setMessage(`Your balance is ${balance}`)
  }

  return (
    <div>
      <input
        type="number"
        value={Amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button color="blue" onClick={deposit}>Add</button>
      <button onClick={withDraw}>Withdraw</button>
      <button onClick={check}>Check Balance</button>
      <h2>{message}</h2>
    </div>
  );
}

export default Manage
