# Arena Cash onboarding hub — validated ASCII wireframe

Single post-signup hub (mobile-first mental model): one primary red CTA, 3-step checklist, “Precisa de ajuda?” with FAQ / contact links. Portuguese copy for UI.

```
┌─────────────────────────────────────────────────────────────────┐
│ █ ARENA CASH (header preto)              Plano Free · 30 dias   │
└─────────────────────────────────────────────────────────────────┘

  Olá, {nome}
  Falta pouco para ativares a conta

  ┌─────────────────────────────────────────────────────────────┐
  │  PRÓXIMO PASSO (eyebrow / neutral-500)                      │
  │                                                             │
  │  Fazer a tua primeira aplicação                             │
  │  Em média < 5 min. Dinheiro disponível após confirmação.    │
  │                                                             │
  │  ┌───────────────────────────────────────────────────────┐  │
  │  │ [ CTA PRIMÁRIO ] Continuar para verificação          │  │  ← brand red, shadow
  │  └───────────────────────────────────────────────────────┘  │
  │                                                             │
  │  Checklist                                                  │
  │  [x] Verificar identidade                                   │
  │  [ ] Adicionar método de pagamento                          │
  │  [ ] Confirmar primeira aplicação                          │
  │                                                             │
  │  Precisa de ajuda?  [Ver perguntas frequentes]  [Falar connosco]
  └─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ (Estado alternativo — mesmo ecrã, checklist atualizado)         │
│  [x] Verificar identidade                                     │
│  [x] Adicionar método de pagamento                            │
│  [ ] Confirmar primeira aplicação                             │
│  CTA: [ Aplicar agora ]                                       │
└─────────────────────────────────────────────────────────────────┘
```

Implementation note: the React app adds dedicated routes for verification, payment, and application while keeping this hub as the home screen.
