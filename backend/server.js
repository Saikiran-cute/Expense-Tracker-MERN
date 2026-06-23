const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let expenses = [];

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
  const expense = {
    id: Date.now(),
    ...req.body,
  };
  expenses.push(expense);
  res.status(201).json(expense);
});

app.put("/api/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  expenses = expenses.map(exp =>
    exp.id === id ? { ...exp, ...req.body } : exp
  );
  res.json({ message: "Expense updated" });
});

app.delete("/api/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  expenses = expenses.filter(exp => exp.id !== id);
  res.json({ message: "Expense deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});