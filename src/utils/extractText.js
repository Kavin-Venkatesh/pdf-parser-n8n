import { PDFParse } from "pdf-parse";

export async function extractTextFromPdf(buffer, password) {
  let parser = null;
  
  try {
    // pdf-parse handles encrypted PDFs directly with password
    parser = new PDFParse({ 
      data: buffer,
      password: password || ""
    });
    
    const result = await parser.getText();
    return result.text;
  } catch (error) {
    throw new Error(`PDF extraction failed: ${error.message}`);
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
}