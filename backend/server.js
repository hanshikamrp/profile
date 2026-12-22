const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allows profile photos to be sent safely

// 1. Connect to your local MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => console.log('Connected to MongoDB!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// 2. Define the Student fields
const studentSchema = new mongoose.Schema({
  photo: String,
  name: String,
  roll:{type:String,unique:true},
  course: String,
  email: String,
  phone: String,
  username: { type: String, trim: true, lowercase: true },
  password: String,
});

const Student = mongoose.model('Student', studentSchema);

// 3. API Routes

// Get all students (for View Student screen)
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new student (for Add Student screen)
app.post('/api/students', async (req, res) => {
  try {
    const existing=await Student.findOne({roll:req.body.roll});
    if(existing){
      return res.status(400).json({message:'Roll no already exists'});
    }
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update an existing student (for Edit Details screen)
app.put('/api/students/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Student Login check (for Login screen)
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const student = await Student.findOne({
      username: username.trim().toLowerCase(),
      password,
    });
    if (!student) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Visual Table View in Browser (http://localhost:5000/table)
app.get('/table', async (req, res) => {
  const students = await Student.find();
  const rows = students.map(s => `
    <tr>
      <td><img src="${s.photo}" width="50" height="50" style="border-radius:50%;object-fit:cover"/></td>
      <td>${s.name}</td>
      <td>${s.roll}</td>
      <td>${s.course}</td>
      <td>${s.email}</td>
      <td>${s.phone}</td>
      <td>${s.username}</td>
    </tr>
  `).join('');

  res.send(`
    <h2 style="font-family:sans-serif">Student Database</h2>
    <table border="1" cellpadding="10" style="border-collapse:collapse;font-family:sans-serif">
      <tr style="background:#f2f6fc">
        <th>Photo</th><th>Name</th><th>Roll No</th><th>Course</th><th>Email</th><th>Phone</th><th>Username</th>
      </tr>
      ${rows}
    </table>
  `);
});
app.listen(5000, () => console.log('Server running on port 5000'));