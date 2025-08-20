import express from 'express';
import db from '../db.js';

const router = express.Router();

const INR = n => new Intl.NumberFormat('en-IN',{ style:'currency', currency:'INR'}).format(n||0);
const sanitize = s => (s || '').toString().trim();
const isAdmin = key => key && key === (process.env.ADMIN_KEY || 'balaji123');

router.get('/admin', (req, res) => {
  const key = req.query.key;
  if (!isAdmin(key)) return res.status(401).send('Unauthorized');

  const q = sanitize(req.query.q);
  const status = sanitize(req.query.status);

  let sql = `SELECT * FROM pickup_requests`;
  const conds = [];
  const params = [];
  if (status) { conds.push(`status = ?`); params.push(status); }
  if (q) {
    conds.push(`(name LIKE ? OR phone LIKE ? OR address LIKE ? OR item_type LIKE ?)`);
    params.push(`%${q}%`,`%${q}%`,`%${q}%`,`%${q}%`);
  }
  if (conds.length) sql += ' WHERE ' + conds.join(' AND ');
  sql += ' ORDER BY created_at DESC, id DESC';

  const rows = db.prepare(sql).all(...params);

  res.render('admin', { title: 'Admin – Balaji', rows, key, INR, q, status });
});

router.post('/admin/update/:id', (req, res) => {
  const key = req.query.key;
  if (!isAdmin(key)) return res.status(401).send('Unauthorized');

  const id = Number(req.params.id);
  const weight = req.body.weight_kg !== '' ? Number(req.body.weight_kg) : null;
  const rate = req.body.rate_per_kg !== '' ? Number(req.body.rate_per_kg) : null;
  const status = sanitize(req.body.status) || 'Pending';
  const notes = sanitize(req.body.notes);

  let amount = null;
  if (weight != null && rate != null) amount = Number((weight * rate).toFixed(2));

  const stmt = db.prepare(`UPDATE pickup_requests SET weight_kg=?, rate_per_kg=?, amount=?, status=?, notes=? WHERE id=?`);
  stmt.run(weight, rate, amount, status, notes, id);

  res.redirect(`/admin?key=${encodeURIComponent(key)}`);
});

router.get('/admin/export', (req, res) => {
  const key = req.query.key;
  if (!isAdmin(key)) return res.status(401).send('Unauthorized');

  const rows = db.prepare('SELECT * FROM pickup_requests ORDER BY id DESC').all();
  const headers = Object.keys(rows[0] || {id:'', created_at:'', name:'', phone:'', address:'', item_type:'', status:'', weight_kg:'', rate_per_kg:'', amount:'', notes:''});
  const csv = [headers.join(',')].concat(rows.map(r => headers.map(h => {
    const val = r[h];
    if (val == null) return '';
    const s = String(val).replace(/\"/g,'\"');
    return /[,"\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s;
  }).join(','))).join('\n');

  res.setHeader('Content-Type','text/csv');
  res.setHeader('Content-Disposition','attachment; filename="balaji_export.csv"');
  res.send(csv);
});

export default router;
