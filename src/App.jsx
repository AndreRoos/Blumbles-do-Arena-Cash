import { Route, Routes } from 'react-router-dom';
import { OnboardingProvider } from './context/OnboardingProvider';
import { Layout } from './components/Layout';
import { HubPage } from './pages/HubPage';
import { KycPage } from './pages/KycPage';
import { PaymentPage } from './pages/PaymentPage';
import { ApplyPage } from './pages/ApplyPage';

export default function App() {
  return (
    <OnboardingProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HubPage />} />
          <Route path="verificacao" element={<KycPage />} />
          <Route path="pagamento" element={<PaymentPage />} />
          <Route path="aplicacao" element={<ApplyPage />} />
        </Route>
      </Routes>
    </OnboardingProvider>
  );
}
