# Arquitectura inicial

## Componentes

- **Frontend React:** pesquisa, mapa, detalhes de viagem, contribuições e administração.
- **API Express:** autenticação/autorização quando necessária, rotas, viagens activas, observações, preços e moderação.
- **MongoDB:** dados geográficos, rotas, segmentos, veículos/viagens, observações e auditoria.
- **Serviço de tempo real:** distribuição de posições GPS e alterações de estado.
- **Motor de percursos:** grafo de paragens e segmentos; avaliar Dijkstra/A* após estruturar os dados reais.
- **Mapas:** MapLibre para apresentação e OpenStreetMap como fonte cartográfica, sujeitos a validação de licenças e cobertura.

## Entidades de domínio sugeridas

- `Municipality`, `Area`, `Landmark`, `Stop`
- `Route`, `RouteVariant`, `RouteSegment`, `TransportMode`
- `VehicleTrip`, `VehiclePosition`, `SeatAvailabilityUpdate`
- `StopInterest`, `TripComment`, `CommunityContribution`
- `FareObservation`, `FareEstimate`, `FareHistory`, `OfficialFareReference`
- `ModerationCase`, `AuditLog`

## Nota sobre identidade

O produto não deve obrigar a uma divisão rígida entre contas de motorista e passageiro. As permissões devem estar ligadas às acções e à confiança/validação necessárias. A publicação de uma viagem pode exigir controlos adicionais sem criar dois universos de utilizadores.

## Segurança de condução

O estado de movimento pode ser estimado por GPS, mas não deve ser usado isoladamente para afirmar que o veículo está estacionado em segurança. A interface deve bloquear interacções durante movimento e exigir uma condição de segurança antes de permitir consulta. A transmissão GPS deve continuar sem exigir interacção.
