import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
  addHandles,
  getHandles,
  fetchStats,
  updateHandle,
  deleteHandle,
  addProblem,
  getProblems,
  updateProblem,
  deleteProblem,
  getProblemStats,
  getAISuggestion,
} from '../controllers/trackerController.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.post('/handles', addHandles);
router.get('/handles', getHandles);
router.get('/stats', fetchStats);
router.put('/handles/:platform', updateHandle);
router.delete('/handles/:platform', deleteHandle);

// Problem management routes
router.post('/problems', addProblem);
router.get('/problems', getProblems);
router.put('/problems/:id', updateProblem);
router.delete('/problems/:id', deleteProblem);
router.get('/problems/stats', getProblemStats);
router.get('/problems/suggestion', getAISuggestion);

export default router;
