import * as Toast from '@radix-ui/react-toast';
import { useAppState } from './hooks/use-app-state.ts';
import { PageShell } from './components/layout/PageShell.tsx';
import { ScreenNav } from './components/shared/ScreenNav.tsx';
import { ConfidenceUpdate } from './screens/ConfidenceUpdate.tsx';
import { Transition } from './screens/Transition.tsx';
import { LeadHome } from './screens/LeadHome.tsx';
import { ProjectDashboard } from './screens/ProjectDashboard.tsx';
import { StageDetail } from './screens/StageDetail.tsx';
import { EscalationConfirmation } from './screens/EscalationConfirmation.tsx';
import { mayaChen, davidPark } from './data/mock-data.ts';

const screenUsers = [mayaChen, mayaChen, davidPark, davidPark, davidPark];

function App() {
  const [state, dispatch] = useAppState();

  const screens = [
    <ConfidenceUpdate key="s1" state={state} dispatch={dispatch} />,
    <Transition key="s-transition" confidenceValue={state.confidenceValue} dispatch={dispatch} />,
    <LeadHome key="s2" state={state} dispatch={dispatch} />,
    <ProjectDashboard key="s3" state={state} dispatch={dispatch} />,
    <StageDetail key="s4" state={state} dispatch={dispatch} />,
  ];

  const currentUser = screenUsers[state.currentScreen] ?? davidPark;

  return (
    <Toast.Provider duration={5000}>
      <PageShell currentUser={currentUser}>
        {screens[state.currentScreen]}
        <ScreenNav
          current={state.currentScreen}
          total={screens.length}
          onNext={() => dispatch({ type: 'NAVIGATE', screen: Math.min(state.currentScreen + 1, screens.length - 1) })}
          onBack={() => dispatch({ type: 'NAVIGATE', screen: Math.max(state.currentScreen - 1, 0) })}
        />
      </PageShell>

      <EscalationConfirmation state={state} dispatch={dispatch} />

      {state.showToast && (
        <Toast.Root
          open={state.showToast}
          onOpenChange={(open) => { if (!open) dispatch({ type: 'DISMISS_TOAST' }); }}
          className="fixed bottom-20 right-8 bg-white border border-gray-200 rounded-lg shadow-card-hover p-4 max-w-sm z-50"
        >
          <Toast.Title className="text-sm font-semibold text-charcoal">
            {state.toastMessage}
          </Toast.Title>
          <Toast.Close
            className="absolute top-2 right-2 text-gray-400 hover:text-charcoal bg-transparent border-none cursor-pointer text-lg"
            aria-label="Dismiss notification"
          >
            &times;
          </Toast.Close>
        </Toast.Root>
      )}

      <Toast.Viewport />
    </Toast.Provider>
  );
}

export default App;
