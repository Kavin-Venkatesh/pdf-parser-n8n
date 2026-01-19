import express from "express";
import cors from "cors";

import parsepdfRouter from "./routes/processPdf.js";
import { loggingMiddleware, authMiddleware } from "./middlewares/auth.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use(loggingMiddleware); 
app.use(authMiddleware);

app.use('/api/pdf', parsepdfRouter);

app.get('/api/health', (req, res) => {
    res.status(200).send('OK');
});


export default app;