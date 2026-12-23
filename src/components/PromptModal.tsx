import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { REUSABLE_TRAVEL_PROMPT } from '../data/promptTemplate';

interface PromptModalProps {
  onClose: () => void;
}

export function PromptModal({ onClose }: PromptModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REUSABLE_TRAVEL_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e4e7ea] px-6 py-4">
          <h2 id="prompt-modal-title" className="font-display text-xl font-semibold text-[#111518]">
            Reusable app prompt
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prompt modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e7ea] text-[#556068] hover:text-[#111518]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <p className="text-xs text-[#556068] mb-3">
            Use this prompt anytime to recreate or customize a Tamil Nadu travel explorer app.
          </p>
          <pre className="whitespace-pre-wrap rounded-xl border border-[#e4e7ea] bg-[#f5f6f7] p-4 font-sans text-xs leading-relaxed text-[#252f36]">
            {REUSABLE_TRAVEL_PROMPT}
          </pre>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#e4e7ea] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#e4e7ea] px-4 py-2 text-sm font-medium text-[#4b555c] hover:text-[#111518]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0e4d45] px-4 py-2 text-sm font-medium text-white hover:bg-[#0a3c36] transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
