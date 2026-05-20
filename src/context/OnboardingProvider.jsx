import { useCallback, useMemo, useState } from 'react';
import { OnboardingContext } from './onboarding-context';

const initialCompleted = {
  identity: false,
  payment: false,
  application: false,
};

export function OnboardingProvider({ children }) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [sentEmailIds, setSentEmailIds] = useState([]);

  const completeStep = useCallback((step) => {
    setCompleted((prev) => ({ ...prev, [step]: true }));
  }, []);

  const sendEmail = useCallback((emailId) => {
    setSentEmailIds((prev) =>
      prev.includes(emailId) ? prev : [...prev, emailId],
    );
  }, []);

  const resetFlow = useCallback(() => {
    setCompleted(initialCompleted);
    setSentEmailIds([]);
  }, []);

  const value = useMemo(
    () => ({
      completed,
      sentEmailIds,
      completeStep,
      sendEmail,
      resetFlow,
    }),
    [completed, sentEmailIds, completeStep, sendEmail, resetFlow],
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}
