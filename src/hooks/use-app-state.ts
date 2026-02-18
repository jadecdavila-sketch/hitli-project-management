import { useReducer } from 'react';
import type { DiagnosticPrompt } from '../types/index.ts';
import { diagnosticPrompts as initialPrompts } from '../data/mock-data.ts';

export interface AppState {
  currentScreen: number;
  confidenceValue: number;
  sliderValue: number;
  hasUpdatedConfidence: boolean;
  whatChangedText: string;
  showToast: boolean;
  toastMessage: string;
  diagnosticPrompts: DiagnosticPrompt[];
  showEscalationModal: boolean;
  escalationSent: boolean;
  escalationAction: string;
}

export type AppAction =
  | { type: 'NAVIGATE'; screen: number }
  | { type: 'UPDATE_SLIDER'; value: number }
  | { type: 'COMMIT_CONFIDENCE' }
  | { type: 'SET_WHAT_CHANGED'; text: string }
  | { type: 'DISMISS_TOAST' }
  | { type: 'TOGGLE_DIAGNOSTIC'; id: string }
  | { type: 'SET_DIAGNOSTIC_RESPONSE'; id: string; response: string }
  | { type: 'OPEN_ESCALATION_MODAL' }
  | { type: 'CLOSE_ESCALATION_MODAL' }
  | { type: 'SET_ESCALATION_ACTION'; text: string }
  | { type: 'SEND_ESCALATION' };

const initialState: AppState = {
  currentScreen: 0,
  confidenceValue: 78,
  sliderValue: 78,
  hasUpdatedConfidence: false,
  whatChangedText: '',
  showToast: false,
  toastMessage: '',
  diagnosticPrompts: initialPrompts,
  showEscalationModal: false,
  escalationSent: false,
  escalationAction: 'Request backup SME assignment or 2-week timeline extension for Stage 4.',
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, currentScreen: action.screen };

    case 'UPDATE_SLIDER':
      return { ...state, sliderValue: action.value };

    case 'COMMIT_CONFIDENCE':
      return {
        ...state,
        confidenceValue: state.sliderValue,
        hasUpdatedConfidence: true,
        showToast: true,
        toastMessage: `Confidence updated to ${state.sliderValue}%. Alert sent to project lead.`,
      };

    case 'SET_WHAT_CHANGED':
      return { ...state, whatChangedText: action.text };

    case 'DISMISS_TOAST':
      return { ...state, showToast: false };

    case 'TOGGLE_DIAGNOSTIC':
      return {
        ...state,
        diagnosticPrompts: state.diagnosticPrompts.map((p) =>
          p.id === action.id ? { ...p, isChecked: !p.isChecked } : p
        ),
      };

    case 'SET_DIAGNOSTIC_RESPONSE':
      return {
        ...state,
        diagnosticPrompts: state.diagnosticPrompts.map((p) =>
          p.id === action.id ? { ...p, response: action.response } : p
        ),
      };

    case 'OPEN_ESCALATION_MODAL':
      return { ...state, showEscalationModal: true };

    case 'CLOSE_ESCALATION_MODAL':
      return { ...state, showEscalationModal: false };

    case 'SET_ESCALATION_ACTION':
      return { ...state, escalationAction: action.text };

    case 'SEND_ESCALATION':
      return {
        ...state,
        escalationSent: true,
        showEscalationModal: false,
        currentScreen: 3,
      };

    default:
      return state;
  }
}

export function useAppState() {
  return useReducer(appReducer, initialState);
}
