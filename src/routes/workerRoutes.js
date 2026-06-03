import express from 'express'
import { getAllWorkers, createWorker } from '../controllers/workerController.js';

const router = express.Router();

router.get('/',getAllWorkers);

router.post('/', createWorker);
export default router;