import { Router } from 'express';
import { body } from 'express-validator';
import { signup, listUsers } from '../controllers/authController.js';

const router = Router();

router.post('/signup', [
  body('name').isString().isLength({ min: 2 }).withMessage('Name min 2 chars'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
], signup);

// New route to list all registered users
router.get('/users', listUsers);

export default router;
