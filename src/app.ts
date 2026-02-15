import express from 'express';
import multer from 'multer';
import { uploadData } from './controllers/uploadController.js';
import { initTables } from './database/initDb.js';
import { errorHandler } from './middlewares/errorHandler.js';
import dataRouter from './routes/dataRoutes.js';
import searchRouter from './routes/searchRoutes.js';

const app = express();
const upload = multer();

// init database
initTables();

app.use(express.json());

// Routes
app.use('/data', dataRouter);
app.use('/search', searchRouter);
app.post('/upload', upload.single('data'), uploadData);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;
