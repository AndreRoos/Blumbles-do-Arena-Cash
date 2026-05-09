import { useCallback, useMemo, useState } from 'react';
import { OnboardingContext } from './onboarding-context';

const initialCompleted = {
  identity: false,
  payment: false,
  application: false,
};

export function OnboardingProvider({ children }) {
  const [completed, setCompleted] = useState(initialCompleted);

  const completeStep = useCallback((step) => {
    setCompleted((prev) => ({ ...prev, [step]: true }));
  }, []);

  const resetFlow = useCallback(() => {
    setCompleted(initialCompleted);
  }, []);

  const value = useMemo(
    () => ({
      completed,
      completeStep,
      resetFlow,
    }),
    [completed, completeStep, resetFlow],
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}
