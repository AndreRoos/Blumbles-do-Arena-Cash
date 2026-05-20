import { buildEmailQueue, customerEmail } from '../emailAutomation';
import { useOnboarding } from '../context/useOnboarding';

function getButtonLabel(status) {
  if (status === 'sent') {
    return 'Email enviado';
  }
  if (status === 'ready') {
    return 'Enviar email simulado';
  }
  if (status === 'skipped') {
    return 'Passo ja concluido';
  }
  return 'A aguardar';
}

export function EmailAutomationPanel() {
  const { completed, sentEmailIds, sendEmail } = useOnboarding();
  const emailQueue = buildEmailQueue(completed, sentEmailIds);
  const nextEmail = emailQueue.find((email) => email.status === 'ready');
  const sentCount = emailQueue.filter((email) => email.status === 'sent').length;

  return (
    <section
      className="card email-automation-card"
      aria-labelledby="email-automation-title"
    >
      <p className="eyebrow">Automacao</p>
      <h2 id="email-automation-title">Sequencia de emails do onboarding</h2>
      <p className="lead">
        Simulacao em memoria: cada email fica disponivel quando o gatilho do
        funil e atingido. Nenhum email real e enviado neste prototipo.
      </p>

      <div className="automation-summary">
        <div>
          <span className="summary-label">Destinatario</span>
          <strong>{customerEmail}</strong>
        </div>
        <div>
          <span className="summary-label">Enviados</span>
          <strong>
            {sentCount}/{emailQueue.length}
          </strong>
        </div>
        <div>
          <span className="summary-label">Proximo disparo</span>
          <strong>{nextEmail ? nextEmail.title : 'Sem email pronto'}</strong>
        </div>
      </div>

      <div className="email-sequence">
        {emailQueue.map((email) => (
          <article
            className={`email-step email-step--${email.statusTone}`}
            key={email.id}
          >
            <div className="email-step__header">
              <div>
                <p className="email-step__cadence">{email.cadence}</p>
                <h3>{email.title}</h3>
              </div>
              <span className={`status-pill status-pill--${email.statusTone}`}>
                {email.statusLabel}
              </span>
            </div>
            <p className="email-step__trigger">
              <strong>Gatilho:</strong> {email.trigger}
            </p>
            <p>{email.preview}</p>

            <details className="email-preview">
              <summary>Pre-visualizar email</summary>
              <div className="email-preview__body">
                <p>
                  <strong>Assunto:</strong> {email.subject}
                </p>
                {email.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </details>

            <button
              type="button"
              className="btn-secondary"
              disabled={email.status !== 'ready'}
              onClick={() => sendEmail(email.id)}
            >
              {getButtonLabel(email.status)}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
