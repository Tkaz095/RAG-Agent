import { ArrowLeft, Plus, Upload as UploadIcon } from 'lucide-react';
import { Button, Empty, Modal, Switch, Upload, message } from 'antd';
import type { RcFile, UploadFile } from 'antd/es/upload/interface';
import { useRef, useState } from 'react';
import type { SourceFile } from '../App';

interface SourceFilesPageProps {
  sourceFiles: SourceFile[];
  onToggleSourceFile: (id: string) => void;
  onAddSourceFiles: (files: File[]) => void;
  onBackToDashboard: () => void;
}

const ACCEPTED_EXTENSIONS = ['pdf', 'xlsx', 'docx', 'txt'];

export function SourceFilesPage({
  sourceFiles,
  onToggleSourceFile,
  onAddSourceFiles,
  onBackToDashboard
}: SourceFilesPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const dragDepthRef = useRef(0);

  const filterSupportedFiles = (files: File[]) => {
    const accepted: File[] = [];
    const rejected: string[] = [];

    files.forEach(file => {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      if (ACCEPTED_EXTENSIONS.includes(ext)) {
        accepted.push(file);
      } else {
        rejected.push(file.name);
      }
    });

    return { accepted, rejected };
  };

  const handleAddFiles = () => {
    const files = pendingFiles
      .map(file => file.originFileObj)
      .filter((file): file is RcFile => Boolean(file));

    if (files.length === 0) {
      message.warning('Please choose at least one file.');
      return;
    }

    onAddSourceFiles(files);
    setPendingFiles([]);
    setIsModalOpen(false);
    message.success(`Added ${files.length} source file${files.length > 1 ? 's' : ''}.`);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current -= 1;
    if (dragDepthRef.current <= 0) {
      dragDepthRef.current = 0;
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragDepthRef.current = 0;

    const files = Array.from(e.dataTransfer.files || []);
    const { accepted, rejected } = filterSupportedFiles(files);

    if (rejected.length > 0) {
      message.warning(`Unsupported file type: ${rejected.join(', ')}`);
    }

    if (accepted.length > 0) {
      onAddSourceFiles(accepted);
      message.success(`Added ${accepted.length} source file${accepted.length > 1 ? 's' : ''}.`);
    }
  };

  return (
    <div className="mx-auto h-full min-h-0 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Source Files</h2>

        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-border bg-card px-4 py-2 text-sm transition-colors hover:bg-accent"
        >
          <ArrowLeft className="size-4" />
          Back to Dashboard
        </button>
      </div>

      <section
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`rounded-2xl border bg-card p-4 shadow-sm flex-1 min-h-0 overflow-hidden transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-border'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold">Current Source Files ({sourceFiles.length})</h3>
          <Button
            type="primary"
            icon={<Plus className="size-4" />}
            onClick={() => setIsModalOpen(true)}
          >
            Add
          </Button>
        </div>

        <div className="h-full overflow-y-auto pr-1">
          {sourceFiles.length === 0 ? (
            <div className="h-full grid place-items-center">
              <Empty description="No source file yet" />
            </div>
          ) : (
            <div className="space-y-2">
              {sourceFiles.map(file => (
                <div
                  key={file.id}
                  className="rounded-lg border border-border px-3 py-2 bg-background"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{file.path}</p>
                    </div>
                    <Switch
                      checked={file.enabled}
                      checkedChildren="On"
                      unCheckedChildren="Off"
                      onChange={() => onToggleSourceFile(file.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        title="Add source files"
        open={isModalOpen}
        okText="Add files"
        onCancel={() => {
          setIsModalOpen(false);
          setPendingFiles([]);
        }}
        onOk={handleAddFiles}
      >
        <p className="mb-3 text-sm text-muted-foreground">Supported types: .pdf, .xlsx, .docx, .txt</p>
        <Upload
          className="block w-full [&_.ant-upload]:block [&_.ant-upload]:w-full"
          multiple
          accept=".pdf,.xlsx,.docx,.txt"
          fileList={pendingFiles}
          beforeUpload={(file) => {
            const ext = file.name.split('.').pop()?.toLowerCase() || '';
            if (!ACCEPTED_EXTENSIONS.includes(ext)) {
              message.error(`${file.name} is not a supported type.`);
              return Upload.LIST_IGNORE;
            }
            return false;
          }}
          onChange={({ fileList }) => setPendingFiles(fileList)}
        >
          <div className="w-full border-2 border-dashed border-border rounded-lg p-6 hover:border-primary hover:bg-accent/50 transition-all flex flex-col items-center gap-3 group cursor-pointer">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <UploadIcon className="size-6 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Select files from your computer</p>
              <p className="text-xs text-muted-foreground mt-1">PDF, Excel, Word, or Text</p>
              <p className="text-xs text-muted-foreground mt-1">.pdf .xlsx .docx .txt</p>
            </div>
          </div>
        </Upload>
      </Modal>
    </div>
  );
}