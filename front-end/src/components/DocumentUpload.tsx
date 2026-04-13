// import { AlertCircle, Upload, X } from 'lucide-react';
import { MessageSquare, PanelRightClose, Upload, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
// import { getAcceptedFileTypes, getFileTypeIcon, type FileType } from '../utils/fileParser';
import { getAcceptedFileTypes, type FileType } from '../utils/fileParser';
interface Document {
  id: string;
  name: string;
  content: string;
  fileType: FileType;
  uploadedAt: Date;
}

interface DocumentUploadProps {
  documents: Document[];
  selectedDocumentIds: string[];
  onToggleDocumentSelection: (id: string) => void;
  onUpload: (file: File) => void;
  onDelete: (id: string) => void;
  onClose?: () => void;
}

export function DocumentUpload({
  documents,
  selectedDocumentIds,
  onToggleDocumentSelection,
  onUpload,
  onDelete,
  onClose
}: DocumentUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const processFiles = (files: File[]) => {
    if (files.length > 0) {
      files.forEach(file => onUpload(file));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current -= 1;
    if (dragDepthRef.current <= 0) {
      setIsDragging(false);
      dragDepthRef.current = 0;
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragDepthRef.current = 0;
    const files = Array.from(e.dataTransfer.files || []);
    processFiles(files);
  };

  return (
    <div className="w-full xl:w-72 self-stretch flex flex-col xl:h-full min-h-0">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-card rounded-xl border p-4 flex-1 overflow-hidden flex flex-col transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-border'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="size-5 text-primary" />
            <h2 className="text-lg font-semibold">Documents</h2>
          </div>
          <div className="flex items-center gap-1">
            {documents.length > 0 && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-primary"
                title="Add more documents"
              >
                <Upload className="size-4" />
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-accent transition-colors"
                title="Hide documents"
              >
                <PanelRightClose className="size-4" />
              </button>
            )}
          </div>
        </div>

        {documents.length === 0 ? (
          <div className="pt-2">
            <p className="text-sm text-muted-foreground mb-3">
              Upload documents to this chat
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-border rounded-lg px-4 py-5 hover:border-primary hover:bg-accent/50 transition-all flex flex-col items-center gap-2 group"
            >
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Upload className="size-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium">Upload Document</p>
                <p className="text-xs text-muted-foreground mt-0.5">PDF, Excel, Word, or Text</p>
                <p className="text-xs text-muted-foreground mt-0.5">.pdf .xlsx .docx .txt</p>
              </div>
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <h3 className="text-sm font-medium mb-2">
              Uploaded ({documents.length})
            </h3>
            <div className="space-y-2 overflow-y-auto flex-1">
              <AnimatePresence>
                {documents.map((doc) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-accent/50 hover:bg-accent transition-colors group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDocumentIds.includes(doc.id)}
                      onChange={() => onToggleDocumentSelection(doc.id)}
                      className="mt-1 size-4 accent-[rgb(var(--primary))]"
                      title="Use this file for AI answers"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.fileType.toUpperCase()} • {new Date(doc.uploadedAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <button
                      onClick={() => onDelete(doc.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-destructive/10 rounded flex-shrink-0"
                    >
                      <X className="size-4 text-destructive" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={getAcceptedFileTypes()}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
