import path from 'node:path';
import mammoth from 'mammoth';
import { PDFParse } from 'pdf-parse';
import xlsx from 'xlsx';
import { AppError } from '../middlewares/errorHandler.js';

const SUPPORTED_EXTENSIONS = ['.pdf', '.docx', '.xlsx', '.xls'];

const extractPdfText = async (buffer: Buffer): Promise<string> => {
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  await parser.destroy();
  return result.text ?? '';
};

const extractDocxText = async (buffer: Buffer): Promise<string> => {
  const result = await mammoth.extractRawText({ buffer });
  return result.value ?? '';
};

const extractExcelText = (buffer: Buffer): string => {
  const workbook = xlsx.read(buffer, { type: 'buffer' });

  return workbook.SheetNames.map((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json<(string | number | boolean | null)[]>(sheet, {
      header: 1,
      blankrows: false,
    });

    const content = rows
      .map((row) => row.map((cell) => (cell == null ? '' : String(cell))).join(' | '))
      .join('\n');

    return `--- Sheet: ${sheetName} ---\n${content}`;
  }).join('\n\n');
};

export const extractTextFromFile = async (file: Express.Multer.File): Promise<string> => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (!SUPPORTED_EXTENSIONS.includes(extension)) {
    throw new AppError('Unsupported file format. Allowed: PDF, DOCX, XLSX, XLS', 400);
  }

  let rawText = '';

  if (extension === '.pdf') {
    rawText = await extractPdfText(file.buffer);
  } else if (extension === '.docx') {
    rawText = await extractDocxText(file.buffer);
  } else {
    rawText = extractExcelText(file.buffer);
  }

  const text = rawText.trim();
  if (!text) {
    throw new AppError(`File ${file.originalname} does not contain readable text`, 400);
  }

  return text;
};
