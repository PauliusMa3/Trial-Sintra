import { type NormalizedError } from "../api";
import { CopyButton } from "./CopyButton";

interface ErrorDisplayProps {
  error: NormalizedError;
}

export function ErrorDisplay({ error }: ErrorDisplayProps) {
  return (
    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
      <p className="text-sm text-red-800 font-medium">{error.message}</p>
      {error.requestId && (
        <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
          Request ID: <code className="bg-red-100 px-1 py-0.5 rounded">{error.requestId}</code>
          <CopyButton content={error.requestId} className="inline-flex" />
        </p>
      )}
    </div>
  );
}
