const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let leads = [];

// Public form API without authentication
app.post('/api/enquiries', (req, res) => {
  const lead = { id: Date.now(), ...req.body, claimedBy: null };
  leads.push(lead);
  res.status(201).json({ message: 'Enquiry submitted', lead });
});

// Fetch unclaimed public enquiries
app.get('/api/enquiries/unclaimed', (req, res) => {
  res.json(leads.filter((l) => !l.claimedBy));
});

// Claim a lead
app.patch('/api/enquiries/:id/claim', (req, res) => {
  const lead = leads.find((l) => l.id == req.params.id);
  if (!lead) return res.status(404).json({ message: 'Not found' });
  lead.claimedBy = req.body.counselorEmail || 'counselor@crm.com';
  res.json(lead);
});

app.listen(5000, () => console.log('CRM API running on port 5000'));
