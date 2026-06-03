//src/app.js
import express from 'express';
import cors from 'cors';
import workerRoutes from './routes/workerRoutes.js';

const app = express();
app.use(cors());
app.use(express.json())

// Basic Health Check Route
app.get('/api/health', (req,res)=>{
    res.status(200).json({status: 'success', message: 'AgriCrew API is running perfectly!'});
})

app.use('/api/v1/workers', workerRoutes);

export default app;