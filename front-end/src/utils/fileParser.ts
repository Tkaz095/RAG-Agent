import mammoth from 'mammoth';
import * as XLSX from 'xlsx';

export type FileType = 'text' | 'pdf' | 'excel' | 'word';

export interface ParsedFile {
  content: string;
  type: FileType;
}

export async function parseFile(file: File): Promise<ParsedFile> {
  const extension = file.name.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'txt':
      return parseTextFile(file);
    case 'pdf':
      return parsePDFFile(file);
    case 'xlsx':
    case 'xls':
      return parseExcelFile(file);
    case 'docx':
      return parseWordFile(file);
    default:
      throw new Error(`Unsupported file type: ${extension}`);
  }
}

async function parseTextFile(file: File): Promise<ParsedFile> {
  const content = await file.text();
  return { content, type: 'text' };
}

async function parsePDFFile(file: File): Promise<ParsedFile> {
  try {
    const pdfjsLib = await import('pdfjs-dist');

    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ');
      fullText += pageText + '\n';
    }

    return { content: fullText.trim(), type: 'pdf' };
  } catch (error) {
    console.error('PDF parsing error:', error);
    return {
      content: 'Error parsing PDF file. Please ensure the file is a valid PDF document.',
      type: 'pdf'
    };
  }
}

async function parseExcelFile(file: File): Promise<ParsedFile> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });

  let content = '';
  workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const sheetData = XLSX.utils.sheet_to_txt(worksheet);
    content += `\n--- Sheet: ${sheetName} ---\n${sheetData}\n`;
  });

  return { content: content.trim(), type: 'excel' };
}

async function parseWordFile(file: File): Promise<ParsedFile> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return { content: result.value, type: 'word' };
}

export function getFileTypeIcon(type: FileType): string {
  switch (type) {
    case 'text':
      return '📄';
    case 'pdf':
      return '📕';
    case 'excel':
      return '📊';
    case 'word':
      return '📘';
    default:
      return '📄';
  }
}

export function getAcceptedFileTypes(): string {
  return '.txt,.pdf,.xlsx,.xls,.docx';
}
