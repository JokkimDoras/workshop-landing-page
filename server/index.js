const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store mimicking a database array
const enquiries = [];

// POST Endpoint
app.post('/api/enquiry', (req, res) => {
  const { name, email, phone } = req.body;

  // Simple Validation
  if (!name || !email || !phone) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields (Name, Email, Phone Number) are required.' 
    });
  }

  // Regex email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please provide a valid email address.' 
    });
  }

  // Save data to memory
  const newEnquiry = { name, email, phone };
  enquiries.push(newEnquiry);

  console.log('New Lead Captured:', newEnquiry);

  return res.status(200).json({
    success: true,
    message: 'Enquiry submitted successfully! We will get back to you soon.',
    data: newEnquiry
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});