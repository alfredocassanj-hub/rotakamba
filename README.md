# RotaKamba

Plataforma colaborativa de mobilidade urbana, inicialmente concebida para cobrir Luanda.

> Encontra o teu caminho.

## Objectivo

Ajudar as pessoas a planear viagens em transportes colectivos, conhecer rotas e paragens, acompanhar táxis com GPS activo, consultar lugares disponíveis e contribuir com informação comunitária.

## Stack proposta

- Frontend: React + Vite
- Backend: Node.js + Express
- Base de dados: MongoDB + Mongoose
- Mapas: MapLibre + OpenStreetMap (integração a implementar)
- Tempo real: WebSocket/Socket.IO (a avaliar e implementar)

## Estrutura

```text
rotakamba/
├── docs/                 # Requisitos, arquitectura e decisões
├── frontend/             # Aplicação React
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── features/     # Funcionalidades por domínio
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       ├── services/
│       └── styles/
├── backend/              # API Node.js/Express
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── validators/
└── shared/               # Tipos, constantes e contratos partilhados
```

## Estado actual

Este ZIP contém a estrutura inicial e documentação de projecto. Não inclui ainda funcionalidades implementadas, dados reais de rotas, preços confirmados, contas de utilizador ou integração de mapas/GPS.

## Princípios de produto já definidos

1. Cobertura-alvo: toda a província de Luanda, com expansão futura.
2. Planeamento multimodal: candongueiros, moto-táxis, táxis de praça, viaturas ligeiras e autocarros.
3. Acompanhamento em tempo real apenas quando existir uma fonte GPS activa; não inventar posições nem previsões.
4. O motorista pode publicar uma viagem e actualizar manualmente os lugares disponíveis.
5. Passageiros podem acompanhar viagens, indicar que esperam numa paragem e comentar/perguntar.
6. Não exigir perfis separados de motorista e passageiro como princípio central do produto.
7. O motorista não deve ler nem responder a mensagens enquanto conduz.
8. Comunidade pode sugerir e corrigir rotas, preços e condições, com validação e níveis de confiança.
9. Preços habituais, observados e intervalos estimados devem ser apresentados separadamente.
10. Nunca apresentar contribuições não verificadas como informação confirmada.

## Começar

Os projectos frontend e backend ainda não foram inicializados. Para iniciar o desenvolvimento, criar primeiro os respectivos `package.json`, configurar variáveis de ambiente e implementar os módulos pela ordem definida em `docs/ROADMAP.md`.
