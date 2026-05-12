import { useEffect, useState, type ReactElement } from "react";
import type { Expense } from "./ExpenseTypes";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function ExpenseTracker() {
  const [titleInput, setTitleInput] = useState<string>("");
  const [amountInput, setAmountInput] = useState<number>(0);
  const [categoryInput, setCategoryInput] = useState<string>("");
  const [dateInput, setDateInput] = useState<Date | null>(null);

  const [message, setMessage] = useState("");

  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [searchInput, setSearchInput] = useState("");

  const [sortType, setSortType] = useState<
    "title" | "date" | "month" | "category"
  >("date");

  const [expense, setExpense] = useState<Expense[]>(() => {
    const savedExpense = localStorage.getItem("expenses");
    if (savedExpense) {
      return JSON.parse(savedExpense) as Expense[];
    }
    return [];
  });

  const filteredExpenses = expense
    .filter((e) => {
      if (sortType === "title") {
        return e.title.toLowerCase().includes(searchInput.toLowerCase());
      }

      if (sortType === "category") {
        return e.category.toLowerCase().includes(searchInput.toLowerCase());
      }

      if (sortType === "date") {
       
        const day = new Date(e.date).getDate().toString();
        return day.includes(searchInput)
      }

      if (sortType === "month") {
        const month = new Date(e.date)
          .toLocaleString("default", { month: "long" })
          .toLowerCase();

        return month.includes(searchInput.toLowerCase());
      }

      return true;
    })
    .sort((a, b) => {
      if (b.createdAt !== a.createdAt) {
        return b.createdAt - a.createdAt;
      }
      return 0;
    });

  function handleSearchInput(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchInput(e.target.value);
  }

  function handleTitleInput(e: React.ChangeEvent<HTMLInputElement>) {
    setTitleInput(e.target.value);
  }

  function handleAmountInput(e: React.ChangeEvent<HTMLInputElement>) {
    setAmountInput(Number(e.target.value));
  }

  function handleCategoryInput(e: React.ChangeEvent<HTMLInputElement>) {
    setCategoryInput(e.target.value);
  }

  function showMessage(msg: string) {
    setMessage(msg);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expense));
  }, [expense]);

  useEffect(()=>{

    if(searchInput===""){
      return
    }
    if(filteredExpenses.length === 0){
      showMessage(`No items found with "${searchInput}"`)
    }
  },[searchInput,filteredExpenses])

  function addExpense() {
    if (
      titleInput.trim() === "" ||
      amountInput <= 0 ||
      categoryInput.trim() === "" ||
      !dateInput
    ) {
      showMessage("All fields are required!");
      return;
    }

    if (editIndex !== null) {
      const updatedExpense = expense.map((e, i) => {
        if (e.id === editIndex) {
          return {
            ...e,
            title: titleInput,
            amount: amountInput,
            category: categoryInput,
            date: dateInput.toISOString(),
            createdAt: Date.now(),
          };
        }
        return e;
      });

      setExpense(updatedExpense);
      setEditIndex(null);
    } else {
      const newExpense: Expense = {
        id: Date.now(),
        title: titleInput,
        amount: amountInput,
        category: categoryInput,
        date: dateInput.toISOString(),
        createdAt: Date.now(),
      };

      setExpense([...expense, newExpense]);
    }

    setTitleInput("");
    setAmountInput(0);
    setCategoryInput("");
    setDateInput(null);
  }

  function editExpense(id: number) {
    const editItem = expense.find((e) => e.id === id);

    if (!editItem) return;

    setTitleInput(editItem.title);
    setAmountInput(editItem.amount);
    setCategoryInput(editItem.category);
    setDateInput(new Date(editItem.date));

    setEditIndex(id);
  }

  function deleteExpense(id: number) {
    const newExpense: Expense[] = [];
    for (let i = 0; i < expense.length; i++) {
      if (expense[i].id !== id) {
        newExpense.push(expense[i]);
      }
    }

    setExpense(newExpense);
    setEditIndex(null);

    setTitleInput("");
    setAmountInput(0);
    setCategoryInput("");
    setDateInput(null);
  }

  const total = expense.reduce((sum, e) => {
    return sum + e.amount;
  }, 0);

  const currentMonthTotal = expense.reduce((sum, e) => {
    const expenseDate = new Date(e.date);
    const now = new Date();

    if (
      expenseDate.getMonth() === now.getMonth() &&
      expenseDate.getFullYear() === now.getFullYear()
    ) {
      return sum + e.amount;
    }

    return sum;
  }, 0);

  const highestExpense =
    expense.length > 0 ? Math.max(...expense.map((e) => e.amount)) : 0;

  return (
    <div>
      <h1>Expense Tracker App</h1>
      {message && <p>{message}</p>}
      <h2>Total₹:{total}</h2>
      <h2>This Month Total: ₹{currentMonthTotal}</h2>
      <h2>Highest Expense:{highestExpense}</h2>

      <input
        type="text"
        value={searchInput}
        onChange={handleSearchInput}
        placeholder="Enter title to search..."
      />

      <select
        value={sortType}
        onChange={(e) =>
          setSortType(e.target.value as "title" | "date" | "month" | "category")
        }
      >
        <option value={"date"}>Sort By Date</option>
        <option value={"month"}>Sort By Month</option>
        <option value={"category"}>Sort By Category</option>
        <option value={"title"}>Sort By Title</option>
      </select>
      <br />
      <br />

      <input
        type="text"
        value={titleInput}
        onChange={handleTitleInput}
        placeholder="Enter Expense Title"
      />

      <input
        type="number"
        value={amountInput}
        onChange={handleAmountInput}
        placeholder="Enter amount"
      />

      <input
        type="text"
        value={categoryInput}
        onChange={handleCategoryInput}
        placeholder="Enter category"
      />

      <DatePicker
        selected={dateInput}
        onChange={(date: Date | null) => setDateInput(date)}
        dateFormat={"yyyy-MM-dd"}
        placeholderText="Select date"
      ></DatePicker>

      <button onClick={addExpense}>
        {editIndex == null ? "Add" : "Update"}
      </button>

      <ul>
        {filteredExpenses.map((e) => (
          <li key={e.id}>
            {e.title} ₹{e.amount} {e.category}
            <button onClick={() => editExpense(e.id)}>Edit</button>
            <button onClick={() => deleteExpense(e.id)}>Delete</button>
            <p>{e.date ? new Date(e.date).toDateString() : "No date"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseTracker;
