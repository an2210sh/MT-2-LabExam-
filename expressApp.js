import express from "express";

const app = express();
const PORT = 5000;

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

let employees = [
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
];

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Company Employee Directory</h1>");
});

app.get("/contact", (req, res) => {
  res.status(200).send("<h1>Acme Corp</h1><p>Sector 62, Noida</p><p>Mon-Fri, 9:30 AM - 6:00 PM</p>");
});

app.get("/employees", (req, res) => {
  const { department } = req.query;
  if (!department) return res.status(200).json(employees);
  res.status(200).json(employees.filter((e) => e.department.toLowerCase() === department.toLowerCase()));
});

app.get("/employees/:id", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) return res.status(404).json({ message: "Employee not found" });
  res.status(200).json(emp);
});

app.post("/employees", (req, res) => {
  const { id, name, department, designation, salary, leavesLeft } = req.body || {};
  if (!id || !name || !department || !designation || typeof salary !== "number" || salary <= 0 || leavesLeft === undefined) {
    return res.status(400).json({ message: "Invalid employee data" });
  }
  if (employees.some((e) => e.id === id)) {
    return res.status(409).json({ message: "Employee ID already exists" });
  }
  const employee = { id, name, department, designation, salary, leavesLeft };
  employees.push(employee);
  res.status(201).json({ message: "Employee added successfully", employee });
});

app.put("/employees/:id", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) return res.status(404).json({ message: "Employee not found" });
  const { id, ...updates } = req.body || {};
  Object.assign(emp, updates);
  res.status(200).json({ message: "Employee updated", employee: emp });
});

app.delete("/employees/:id", (req, res) => {
  const idx = employees.findIndex((e) => e.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: "Employee not found" });
  const [deleted] = employees.splice(idx, 1);
  res.status(200).json({ message: "Employee deleted", employee: deleted });
});

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({ message: "Invalid JSON" });
  }
  res.status(500).json({ message: "Server error" });
});

app.listen(PORT, () => console.log(`Express Server running at http://localhost:${PORT}`));