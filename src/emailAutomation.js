export const customerEmail = 'cliente@arenacash.example';

const statusCopy = {
  ready: {
    label: 'Pronto para enviar',
    tone: 'ready',
  },
  waiting: {
    label: 'A aguardar gatilho',
    tone: 'waiting',
  },
  sent: {
    label: 'Enviado',
    tone: 'sent',
  },
  skipped: {
    label: 'Ignorado pelo progresso',
    tone: 'skipped',
  },
};

export const emailAutomationRules = [
  {
    id: 'welcome-free-plan',
    title: 'Boas-vindas ao plano Free',
    cadence: 'D0 - imediato',
    trigger: 'Conta criada no onboarding',
    subject: 'Comeca em 3 passos com a Arena Cash',
    preview:
      'Mostra o caminho curto para completar a conta e fazer a primeira aplicacao.',
    body: [
      'Ola,',
      'Bem-vindo a Arena Cash. Para ativares a conta no plano Free, completa verificacao, pagamento e primeira aplicacao.',
      'Este email aponta para o hub e reforca o beneficio de concluir tudo nos primeiros 30 dias.',
    ],
    isReady: () => true,
  },
  {
    id: 'identity-reminder',
    title: 'Lembrete de verificacao',
    cadence: 'D1 - se pendente',
    trigger: 'Identidade ainda nao verificada',
    subject: 'Falta verificar a tua identidade',
    preview:
      'Reforca que o KYC e o primeiro desbloqueio para avancar no fluxo.',
    body: [
      'Ola,',
      'Ainda falta verificar a tua identidade para poderes adicionar o metodo de pagamento.',
      'Leva menos de alguns minutos neste prototipo e deixa o proximo passo desbloqueado.',
    ],
    isReady: (completed) => !completed.identity,
    isSkipped: (completed) => completed.identity,
  },
  {
    id: 'payment-reminder',
    title: 'Lembrete de pagamento',
    cadence: 'D2 - apos KYC',
    trigger: 'Identidade verificada sem metodo de pagamento',
    subject: 'Adiciona um metodo de pagamento para continuar',
    preview:
      'Leva utilizadores verificados ao segundo passo antes da primeira aplicacao.',
    body: [
      'Ola,',
      'A tua identidade ja esta verificada. O proximo passo e adicionar um metodo de pagamento.',
      'Depois disso, podes confirmar a primeira aplicacao diretamente no hub.',
    ],
    isReady: (completed) => completed.identity && !completed.payment,
    isSkipped: (completed) => completed.payment,
  },
  {
    id: 'application-reminder',
    title: 'Lembrete da primeira aplicacao',
    cadence: 'D3 - apos pagamento',
    trigger: 'Metodo de pagamento registado sem aplicacao',
    subject: 'Ja podes fazer a primeira aplicacao',
    preview:
      'Converte contas quase completas para o marco principal dos primeiros 30 dias.',
    body: [
      'Ola,',
      'Ja tens a verificacao e o metodo de pagamento concluidos.',
      'Confirma a primeira aplicacao para completar a ativacao da conta Arena Cash.',
    ],
    isReady: (completed) =>
      completed.identity && completed.payment && !completed.application,
    isSkipped: (completed) => completed.application,
  },
  {
    id: 'activation-confirmation',
    title: 'Confirmacao de ativacao',
    cadence: 'Logo apos completar',
    trigger: 'Todos os passos concluidos',
    subject: 'Conta Arena Cash ativada',
    preview:
      'Celebra a conclusao do onboarding e orienta para os proximos habitos.',
    body: [
      'Ola,',
      'A tua conta foi ativada neste fluxo de demonstracao.',
      'Continua a acompanhar a evolucao e prepara a proxima aplicacao quando fizer sentido.',
    ],
    isReady: (completed) =>
      completed.identity && completed.payment && completed.application,
  },
];

export function buildEmailQueue(completed, sentEmailIds) {
  return emailAutomationRules.map((rule) => {
    const sent = sentEmailIds.includes(rule.id);
    const ready = rule.isReady(completed);
    const skipped = !sent && rule.isSkipped?.(completed);
    const status = sent
      ? 'sent'
      : skipped
        ? 'skipped'
        : ready
          ? 'ready'
          : 'waiting';

    return {
      ...rule,
      status,
      statusLabel: statusCopy[status].label,
      statusTone: statusCopy[status].tone,
    };
  });
}
