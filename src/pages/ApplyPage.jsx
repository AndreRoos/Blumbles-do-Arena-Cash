import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/useOnboarding';

export function ApplyPage() {
  const navigate = useNavigate();
  const { completed, completeStep } = useOnboarding();

  const handleSubmit = (e) => {
    e.preventDefault();
    completeStep('application');
    navigate('/');
  };

  return (
    <>
      <p className="eyebrow">Primeira aplicação</p>
      <h1>Confirmar aplicação</h1>
      <p className="lead">
        Define um valor simbólico. No produto real, isto alinha ao evento de
        primeira aplicação em 30 dias.
      </p>

      <div className="card">
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="field">
            <label htmlFor="amount">Valor (€)</label>
            <input id="amount" name="amount" type="text" placeholder="100" />
          </div>
        </form>
        <div className="page-actions">
          <button type="button" className="btn-primary" onClick={handleSubmit}>
            Confirmar primeira aplicação
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            Voltar ao início
          </button>
        </div>
        {completed.application && (
          <p className="lead" style={{ marginTop: 'var(--space-6)', marginBottom: 0 }}>
            Aplicação já confirmada no protótipo — vê o estado no início.
          </p>
        )}
      </div>
    </>
  );
}
