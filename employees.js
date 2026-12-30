const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose
  .connect('mongodb://localhost:27017/testdb')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB error:', err.message));

// Matches the fields in sample_employees.json
const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  department: String,
  salary: Number,
  skills: [String],
  isActive: Boolean,
  joinedAt: Date,
  address: { city: String, state: String, pincode: String },
});

// Third argument = your collection name "sample"
const Employee = mongoose.model('Employee', employeeSchema, 'sample');

// JSON output
app.get('/api/employees', async (req, res) => {
  const filter = {};
  if (req.query.department) filter.department = req.query.department;
  res.json(await Employee.find(filter));
});

// Page output (HTML table)
app.get('/', async (req, res) => {
  const employees = await Employee.find();
  const rows = employees
    .map(
      (e) => `<tr>
        <td>${e.name}</td>
        <td>${e.department}</td>
        <td>${e.age}</td>
        <td>${e.salary}</td>
        <td>${e.address?.city ?? ''}</td>
        <td>${(e.skills || []).join(', ')}</td>
        <td>${e.isActive ? 'Yes' : 'No'}</td>
      </tr>`
    )
    .join('');

  res.send(`<!DOCTYPE html>
  <html>
  <head>
    <title>Employees</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 30px; }
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
      th { background: #f0f0f0; }
    </style>
  </head>
  <body>
    <h2>Employees (${employees.length})</h2>
    <table>
      <tr><th>Name</th><th>Department</th><th>Age</th><th>Salary</th><th>City</th><th>Skills</th><th>Active</th></tr>
      ${rows}
    </table>
  </body>
  </html>`);
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));