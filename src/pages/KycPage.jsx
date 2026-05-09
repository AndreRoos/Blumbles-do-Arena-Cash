import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/useOnboarding';

export function KycPage() {
  const navigate = useNavigate();
  const { completed, completeStep } = useOnboarding();

  const handleSubmit = (e) => {
    e.preventDefault();
    completeStep('identity');
    navigate('/');
  };

  return (
    <>
      <p className="eyebrow">Verificação</p>
      <h1>Identidade</h1>
      <p className="lead">
        Campos fictícios — confirma para simular KYC concluído e voltar ao hub
        com o passo marcado.
      </p>

      <div className="card">
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="field">
            <label htmlFor="doc">Documento (ex.: CC)</label>
            <input id="doc" name="doc" type="text" placeholder="00000000 0 ZZ0" />
          </div>
          <div className="field">
            <label htmlFor="dob">Data de nascimento</label>
            <input id="dob" name="dob" type="text" placeholder="DD/MM/AAAA" />
          </div>
        </form>
        <div className="page-actions">
          <button type="button" className="btn-primary" onClick={handleSubmit}>
            Simular verificação concluída
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            Voltar ao início
          </button>
        </div>
        {completed.identity && (
          <p className="lead" style={{ marginTop: 'var(--space-6)', marginBottom: 0 }}>
            Passo já concluído — podes avançar para pagamento a partir do início.
          </p>
        )}
      </div>
    </>
  );
}
