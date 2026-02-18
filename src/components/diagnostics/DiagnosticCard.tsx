import * as Collapsible from '@radix-ui/react-collapsible';
import { useState } from 'react';
import type { DiagnosticPrompt } from '../../types/index.ts';

interface DiagnosticCardProps {
  prompt: DiagnosticPrompt;
  onToggle: (id: string) => void;
  onResponseChange: (id: string, response: string) => void;
}

export function DiagnosticCard({ prompt, onToggle, onResponseChange }: DiagnosticCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} className="border border-gray-200 rounded-md">
      <Collapsible.Trigger className="w-full flex items-start gap-3 p-4 text-left bg-white hover:bg-gray-100 transition-colors cursor-pointer rounded-md border-none">
        <span className="mt-0.5 flex-shrink-0">
          {prompt.isChecked ? (
            <span className="text-status-green" aria-label="Checked">&#9745;</span>
          ) : (
            <span className="text-gray-400" aria-label="Unchecked">&#9744;</span>
          )}
        </span>
        <span className="text-sm text-charcoal leading-relaxed flex-1">
          {prompt.question}
        </span>
        <span
          className={`text-gray-400 transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          &#9660;
        </span>
      </Collapsible.Trigger>
      <Collapsible.Content className="px-4 pb-4">
        <div className="pt-2 border-t border-gray-100 space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={prompt.isChecked}
              onChange={() => onToggle(prompt.id)}
              className="w-4 h-4 accent-hilti-red"
            />
            <span className="text-xs text-gray-700 font-medium">Mark as reviewed</span>
          </label>
          <textarea
            value={prompt.response}
            onChange={(e) => onResponseChange(prompt.id, e.target.value)}
            placeholder="Add notes or observations..."
            className="w-full text-sm border border-gray-200 rounded-md p-2.5 resize-y min-h-[60px] focus:outline-none focus:ring-2 focus:ring-hilti-red focus:border-transparent"
            aria-label={`Response for: ${prompt.question}`}
          />
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
