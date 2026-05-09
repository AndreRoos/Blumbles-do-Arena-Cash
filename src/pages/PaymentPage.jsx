import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/useOnboarding';

export function PaymentPage() {
  const navigate = useNavigate();
  const { completed, completeStep } = useOnboarding();

  const handleSubmit = (e) => {
    e.preventDefault();
    completeStep('payment');
    navigate('/');
  };

  return (
    <>
      <p className="eyebrow">Pagamento</p>
      <h1>Método de pagamento</h1>
      <p className="lead">
        Adiciona um método para aplicares valores. Dados não são guardados —
        apenas simulação.
      </p>

      <div className="card">
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="field">
            <label htmlFor="iban">IBAN (fictício)</label>
            <input id="iban" name="iban" type="text" placeholder="PT50 …" />
          </div>
        </form>
        <div className="page-actions">
          <button type="button" className="btn-primary" onClick={handleSubmit}>
            Guardar método (simulado)
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            Voltar ao início
          </button>
        </div>
        {completed.payment && (
          <p className="lead" style={{ marginTop: 'var(--space-6)', marginBottom: 0 }}>
            Método já registado neste protótipo — segue para a aplicação no início.
          </p>
        )}
      </div>
    </>
  );
}
