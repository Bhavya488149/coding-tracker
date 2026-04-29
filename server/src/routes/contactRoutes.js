import express from 'express';
import {
  sendMessage,
  getAllMessages,
  updateMessageStatus,
} from '../controllers/contactController.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/', getAllMessages); // This should be protected by admin middleware in production
router.put('/:id', updateMessageStatus); // This should be protected by admin middleware in production

export default router;
