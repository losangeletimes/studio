'use client';

import { UploadCloud } from 'lucide-react';

export default function UploadPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Upload Logs</h1>
      <div className="flex w-full items-center justify-center">
        <label
          htmlFor="dropzone-file"
          className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card hover:bg-muted"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="mb-4 h-8 w-8 text-muted-foreground" />
            <p className="mb-2 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">LOG, TXT, or JSON files (MAX. 10MB)</p>
          </div>
          <input id="dropzone-file" type="file" className="hidden" />
        </label>
      </div>
       <p className="text-center text-sm text-muted-foreground">
        Upload a log file or a Lighthouse report to begin analysis.
      </p>
    </div>
  );
}
