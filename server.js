import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './routes/authRoutes.js';
import { fileURLToPath } from 'url';
import User from './models/User.js'; // added

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api', authRoutes);

// New HTML route to list users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find({}, { name: 1, email: 1, createdAt: 1 }).sort({ createdAt: -1 });
    const rows = users.map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td>${new Date(u.createdAt).toLocaleString()}</td></tr>`).join('');
    res.send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Users</title><style>body{font-family:Arial,system-ui;padding:20px;background:#f5f7fb;}h1{margin-top:0;}table{border-collapse:collapse;width:100%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.08);}th,td{padding:10px 12px;border:1px solid #e2e8f0;font-size:14px;}th{background:#4f46e5;color:#fff;text-align:left;}tbody tr:nth-child(even){background:#f1f5f9;}a{color:#4f46e5;text-decoration:none;font-weight:600;} .badge{background:#4338ca;color:#fff;padding:2px 8px;border-radius:12px;font-size:12px;margin-left:8px;} .topbar{display:flex;align-items:center;gap:12px;margin-bottom:14px;}button{background:#4f46e5;color:#fff;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;}button:hover{background:#4338ca;}</style></head><body><div class="topbar"><h1>Registered Users <span class="badge">${users.length}</span></h1><button onclick="window.location='/'">Back</button></div><table><thead><tr><th>Name</th><th>Email</th><th>Joined</th></tr></thead><tbody>${rows || '<tr><td colspan="3" style="text-align:center;">No users yet</td></tr>'}</tbody></table></body></html>`);
  } catch (e) {
    res.status(500).send('Error loading users');
  }
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://admin:pass123@mongo:27017/mydb?authSource=admin';

mongoose.connect(MONGO_URI).then(() => {
  console.log('Mongo connected');
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(err => {
  console.error('Mongo connection error', err);
  process.exit(1);
});
