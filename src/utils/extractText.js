import { PDFDocument } from "pdf-lib";
import { PDFParse } from "pdf-parse";

export async function extractTextFromPdf(buffer, password) {
  let parser = null;
  
  try {
    parser = new PDFParse({ 
      data: buffer,
      password: password || ""
    });
    
    const result = await parser.getText();
    return result.text;
  } catch (error) {
    try {
      const pdfDoc = await PDFDocument.load(buffer, {
        ignoreEncryption: true,
        password: password || ""
      });

      const unlockedPdf = await pdfDoc.save();
      
      parser = new PDFParse({ data: unlockedPdf });
      const result = await parser.getText();
      
      return result.text;
    } catch (fallbackError) {
      throw new Error(`PDF extraction failed: ${error.message}`);
    }
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
}