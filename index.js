// 1. Import Express
const express = require('express');

// 2. Initialize the Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory "database"
let medications = [
  { id: 1, name: 'Lisinopril', dosage: '10mg', timeOfDay: 'Morning' },
  { id: 2, name: 'Metformin', dosage: '500mg', timeOfDay: 'Evening' },
];


// GET /api/medications - Get all medications
app.get('/api/medications', (req, res) => {
    res.json(medications);
  });

  // GET /api/medications/:id - Get a single medication by its ID
app.get('/api/medications/:id', (req, res) => {
    const medId = parseInt(req.params.id);
    const medication = medications.find(m => m.id === medId);
  
    if (medication) {
      res.json(medication);
    } else {
      res.status(404).send('Medication not found');
    }
  });

// PUT /api/medications/:id - Update (edit) an existing medication
app.put('/api/medications/:id', (req, res) => {
    const medId = parseInt(req.params.id);
    const medication = medications.find(m => m.id === medId);
  
    // If the medication doesn't exist, send a 404 error
    if (!medication) {
      return res.status(404).send('Medication not found');
    }
  
    // Update the medication's properties with the new data from the request body
    medication.name = req.body.name;
    medication.dosage = req.body.dosage;
    medication.timeOfDay = req.body.timeOfDay;
  
    // Send back the updated medication object
    res.json(medication);
  });
// POST /api/medications - Add a new medication
app.post('/api/medications', (req, res) => {
    // Create a new medication object
    const newMedication = {
      id: Date.now(), // Simple way to generate a unique ID
      name: req.body.name,
      dosage: req.body.dosage,
      timeOfDay: req.body.timeOfDay,
    };
  
    medications.push(newMedication);
    res.status(201).json(newMedication);
  });

// DELETE /api/medications/:id - Remove a medication
app.delete('/api/medications/:id', (req, res) => {
    const medId = parseInt(req.params.id);
    const initialLength = medications.length;
  
    // Filter out the medication with the matching ID
    medications = medications.filter(m => m.id !== medId);
  
    if (medications.length < initialLength) {
      res.status(204).send(); // 204 No Content is a standard success response for DELETE
    } else {
      res.status(404).send('Medication not found');
    }
  });
// 3. Define the port
const PORT = 3000;

// 4. Create a basic "GET" endpoint
// This is the simplest endpoint, it just sends a message back.
app.get('/', (req, res) => {
  res.send('Welcome to the MediTracker API!');
});

// 5. Start the server and listen for requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});