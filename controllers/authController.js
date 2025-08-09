import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';
import User from '../models/User.js';

export const signup = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
  }

  const { name, email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = await User.create({ name, email, passwordHash });

    res.status(201).json({ message: 'User created', user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Signup error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// New controller to list all users (excluding password hash)
export const listUsers = async (req, res) => {
  try {
    const users = await User.find({}, { name: 1, email: 1, createdAt: 1 }).sort({ createdAt: -1 });
    res.json({ count: users.length, users });
  } catch (err) {
    console.error('List users error', err);
    res.status(500).json({ message: 'Server error' });
  }
};
