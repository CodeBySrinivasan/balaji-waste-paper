import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use('/static', express.static(path.join(__dirname, 'public')));

// Brand globals
app.use((req, res, next) => {
  res.locals.brand = {
    name: 'Balaji Waste Paper Mart',
    phone: process.env.SHOP_PHONE || '+91 99999 99999',
    tagline: process.env.SHOP_TAGLINE || 'Chennai • Since 1998'
  };
  next();
});

// Routes
app.use('/', publicRoutes);
app.use('/', adminRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('layout', { 
    title: 'Not Found', 
    body: '<div class="card"><h3>Page not found</h3><a class="btn ghost" href="/">Go Home</a></div>' 
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin?key=${process.env.ADMIN_KEY || 'balaji123'}`);
});
