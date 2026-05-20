import { Link } from 'react-router-dom';
import { EmailAutomationPanel } from '../components/EmailAutomationPanel';
import { useOnboarding } from '../context/useOnboarding';

function CheckRow({ done, label }) {
  return (
    <li>
      <span
        className={`check-icon ${done ? 'check-icon--done' : ''}`}
        aria-hidden="true"
      >
        {done ? '✓' : ''}
      </span>
      <span>{label}</span>
    </li>
  );
}

export function HubPage() {
  const { completed } = useOnboarding();

  const ctaConfig = (() => {
    if (!completed.identity) {
      return {
        to: '/verificacao',
        label: 'Continuar para verificação',
      };
    }
    if (!completed.payment) {
      return {
        to: '/pagamento',
        label: 'Adicionar método de pagamento',
      };
    }
    if (!completed.application) {
      return {
        to: '/aplicacao',
        label: 'Aplicar agora',
      };
    }
    return null;
  })();

  const allDone =
    completed.identity && completed.payment && completed.application;

  return (
    <>
      <p className="eyebrow">Próximo passo</p>
      <h1>Falta pouco para ativares a conta</h1>
      <p className="lead">Olá! Completa 3 passos para a tua primeira aplicação.</p>

      <div className="card">
        <p className="eyebrow">Resumo</p>
        <h2>Fazer a tua primeira aplicação</h2>
        <p className="lead">
          Em média menos de 5 minutos. Valores disponíveis após confirmação.
        </p>

        {allDone ? (
          <div className="success-banner" role="status">
            <strong>Conta ativada neste fluxo de demonstração.</strong> Todos os
            passos foram concluídos.
          </div>
        ) : (
          <Link className="btn-primary" to={ctaConfig.to}>
            {ctaConfig.label}
          </Link>
        )}

        <h3 style={{ marginTop: 'var(--space-8)' }}>Checklist</h3>
        <ul className="checklist">
          <CheckRow done={completed.identity} label="Verificar identidade" />
          <CheckRow
            done={completed.payment}
            label="Adicionar método de pagamento"
          />
          <CheckRow
            done={completed.application}
            label="Confirmar primeira aplicação"
          />
        </ul>

        <div className="help-row" id="contact">
          <span>Precisa de ajuda?</span>
          <a className="link-inline" href="#faq">
            Ver perguntas frequentes
          </a>
          <a className="link-inline" href="mailto:suporte@arenacash.example">
            Falar connosco
          </a>
        </div>
      </div>

      <div className="card" id="faq">
        <h3>Perguntas frequentes (protótipo)</h3>
        <p className="lead">
          Bloco de deflexão: no produto real, ligar à base de artigos e aos
          motivos top de tickets do dia 1.
        </p>
      </div>

      <EmailAutomationPanel />
    </>
  );
}
