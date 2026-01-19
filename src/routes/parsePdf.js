import express from "express";
import { parsePdfController, upload } from "../controllers/parsepdf.js";

const router = express.Router();

router.post("/process-pdf", upload.single("file"), parsePdfController);

export default router;