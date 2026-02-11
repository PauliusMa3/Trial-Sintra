"use client";

import { cn } from "../utils/cn";

interface CompetitorReportProps {
  content: string;
  isStreaming: boolean;
  status?: string;
}

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      elements.push(<div key={i} className="h-2" />);
      continue;
    }

    if (/^\*\*(.+)\*\*$/.test(trimmed)) {
      const headerText = trimmed.slice(2, -2);
      elements.push(
        <h3 key={i} className="text-sm font-bold text-blue-900 mt-4 mb-1.5 first:mt-0 flex items-center gap-1.5">
          <span className="w-1 h-4 bg-blue-500 rounded-full inline-block flex-shrink-0" />
          {headerText}
        </h3>
      );
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const bulletContent = trimmed.slice(2);
      elements.push(
        <li key={i} className="text-sm text-gray-700 ml-5 mb-1 list-none relative before:content-[''] before:absolute before:-left-3.5 before:top-[9px] before:w-1.5 before:h-1.5 before:bg-blue-400 before:rounded-full">
          {renderInlineMarkdown(bulletContent)}
        </li>
      );
      continue;
    }

    elements.push(
      <p key={i} className="text-sm text-gray-700 mb-1">
        {renderInlineMarkdown(trimmed)}
      </p>
    );
  }

  return elements;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*(.+?)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[1]) {
      parts.push(
        <strong key={key++} className="font-semibold text-gray-900">{match[2]}</strong>
      );
    } else if (match[3]) {
      parts.push(
        <a
          key={key++}
          href={match[5]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 hover:decoration-blue-500 transition-colors"
        >
          {match[4]}
        </a>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function CompetitorReport({ content, isStreaming, status }: CompetitorReportProps) {
  if (!content && !isStreaming) return null;

  return (
    <div className="mb-6 animate-fade-slide-in">
      <div className="flex items-center gap-2 mb-3">
        <div className={cn(
          "flex items-center justify-center w-7 h-7 rounded-lg",
          isStreaming ? "bg-blue-500 animate-pulse" : "bg-blue-600"
        )}>
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <h2 className="text-sm font-bold text-gray-900 leading-none">Intelligence Brief</h2>
          {isStreaming && status ? (
            <p className="text-xs text-blue-600 mt-0.5 animate-pulse">{status}</p>
          ) : (
            <p className="text-xs text-gray-500 mt-0.5">Competitive insights from web research</p>
          )}
        </div>
      </div>
      <div className={cn(
        "rounded-lg border bg-gradient-to-b from-blue-50/80 to-white",
        isStreaming ? "border-blue-300" : "border-blue-200"
      )}>
        <div className="px-4 py-3">
          {content ? (
            <div className="space-y-0">
              {renderMarkdown(content)}
              {isStreaming && (
                <span className="inline-block w-1.5 h-4 bg-blue-500 animate-pulse ml-0.5 align-text-bottom rounded-sm" />
              )}
            </div>
          ) : isStreaming ? (
            <div className="flex items-center gap-2 py-2">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-sm text-gray-500">{status || "Starting analysis..."}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
