import * as Dialog from '@radix-ui/react-dialog';
import type { AppState, AppAction } from '../hooks/use-app-state.ts';
import { Button } from '../components/shared/Button.tsx';
import { sarahMartinez } from '../data/mock-data.ts';

interface EscalationConfirmationProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export function EscalationConfirmation({ state, dispatch }: EscalationConfirmationProps) {
  const diagnosticNotes = state.diagnosticPrompts
    .filter((p) => p.response)
    .map((p) => p.response)
    .join(' ');

  const summary = [state.whatChangedText, diagnosticNotes].filter(Boolean).join(' — ');

  return (
    <Dialog.Root
      open={state.showEscalationModal}
      onOpenChange={(open) => {
        if (!open) dispatch({ type: 'CLOSE_ESCALATION_MODAL' });
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-card-hover p-6 w-full max-w-lg z-50 max-h-[85vh] overflow-y-auto">
          <Dialog.Title className="text-lg font-bold text-charcoal mb-4">
            Escalate to Sponsor
          </Dialog.Title>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Escalate to</label>
              <div className="flex items-center gap-2 p-3 bg-gray-100 rounded-md">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                  style={{ backgroundColor: sarahMartinez.avatarColor }}
                  aria-hidden="true"
                >
                  {sarahMartinez.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">{sarahMartinez.name}</p>
                  <p className="text-xs text-gray-400">{sarahMartinez.role}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-hilti-red-light text-status-red text-sm font-semibold rounded-md">
                <span aria-hidden="true">&#9888;</span> High
              </div>
              <p className="text-xs text-gray-400 mt-1">Auto-set based on confidence below 70%</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
              <div className="p-3 bg-gray-100 rounded-md text-sm text-gray-700 italic">
                {summary || 'No context provided.'}
              </div>
            </div>

            <div>
              <label htmlFor="escalation-action" className="block text-sm font-medium text-gray-700 mb-1">
                Recommended Action
              </label>
              <textarea
                id="escalation-action"
                value={state.escalationAction}
                onChange={(e) => dispatch({ type: 'SET_ESCALATION_ACTION', text: e.target.value })}
                className="w-full text-sm border border-gray-200 rounded-md p-3 resize-y min-h-[60px] focus:outline-none focus:ring-2 focus:ring-hilti-red focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
            <Dialog.Close asChild>
              <Button variant="secondary">Cancel</Button>
            </Dialog.Close>
            <Button onClick={() => dispatch({ type: 'SEND_ESCALATION' })}>
              Send Escalation
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
