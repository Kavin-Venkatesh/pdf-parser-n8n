import multer from "multer";
import { extractTextFromPdf } from "../utils/extractText.js";
import { maskSensitiveData } from "../utils/maskData.js";
import { extractTransactions } from "../utils/extractTransactions.js";
import { categorizeTransaction } from "../utils/categorize.js";
import { extractAndMaskProfile } from "../utils/extractProfile.js";

const upload = multer({ storage: multer.memoryStorage() });

export async function parsePdfController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "PDF required" });
    }

    const password = req.body.password || null;

    // Extract text
    const rawText = await extractTextFromPdf(req.file.buffer, password);
    
    // Mask full text
    const maskedText = maskSensitiveData(rawText);
    
    // Extract profile details
    const profile = extractAndMaskProfile(rawText);
    
    // Extract & categorize transactions
    const transactions = extractTransactions(rawText).map(txn => ({
      ...txn,
      category: categorizeTransaction(txn.description)
    }));

    res.json({
      success: true,
      transactions
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export { upload };