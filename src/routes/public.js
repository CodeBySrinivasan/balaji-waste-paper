import express from 'express';
import db from '../db.js';

const router = express.Router();

const sanitize = s => (s || '').toString().trim();

router.get('/', (req, res) => {
  res.render('home', { title: 'Balaji Waste Paper Mart – Chennai' });
});

router.get('/pickup', (req, res) => {
  res.render('pickup', { title: 'Request Pickup – Balaji' });
});

router.post('/pickup', (req, res) => {
  const name = sanitize(req.body.name);
  const phone = sanitize(req.body.phone);
  const address = sanitize(req.body.address);
  const item_type = sanitize(req.body.item_type);
  const notes = sanitize(req.body.notes);

  if (!name || !phone || !address || !item_type) {
    return res.status(400).send('Missing required fields');
  }

  const stmt = db.prepare(`INSERT INTO pickup_requests (name, phone, address, item_type, notes) VALUES (?,?,?,?,?)`);
  stmt.run(name, phone, address, item_type, notes);

  res.render('thankyou', { title: 'Request Received', name });
});

export default router;
