# Requisitos do produto — RotaKamba

## 1. Visão

RotaKamba é uma plataforma de mobilidade urbana colaborativa. O utilizador indica origem e destino e recebe opções de percurso, etapas, paragens, modalidades de transporte, custos estimados e alternativas.

## 2. Planeamento de viagens

- Pesquisar por origem e destino.
- Apresentar percursos com uma ou mais etapas.
- Cada etapa contém modalidade, origem, destino, paragens, preço estimado e confiança da informação.
- Permitir ordenar por menor custo, menor duração ou menos transbordos.
- Recalcular o percurso quando necessário.
- Não assumir que existe GPS activo para todos os veículos.

## 3. Veículos em circulação

- Uma viagem publicada contém rota, sentido, modalidade, localização GPS quando disponível, estado e hora da última actualização.
- O motorista pode iniciar e terminar a transmissão da viagem.
- A localização deve expirar/ficar indisponível quando deixar de ser actualizada dentro do limite configurado.
- Mostrar no mapa apenas veículos com localização recente e válida.
- A previsão de chegada só deve ser apresentada quando houver dados suficientes.

## 4. Lugares disponíveis

- O responsável pela publicação da viagem actualiza manualmente o número de lugares livres.
- Guardar valor, hora da actualização e origem da informação.
- Não confundir capacidade total do veículo com lugares livres.
- Permitir indicar estado lotado (zero lugares).
- Apresentar a idade da informação para evitar confiança em dados antigos.

## 5. Participação dos passageiros

- Indicar “Estou à espera” numa paragem.
- Comentar ou fazer perguntas sobre uma viagem.
- Consultar manifestações de interesse agregadas por paragem.
- Evitar que o motorista tenha de responder individualmente enquanto conduz.
- Aplicar limites de frequência, moderação e protecção contra spam.

## 6. Modo de Condução Segura

- Bloquear a leitura e interacção com comentários/mensagens enquanto o veículo estiver em movimento.
- A retoma do movimento deve bloquear imediatamente as interacções.
- A regra escolhida é considerar 30 segundos de paragem antes de permitir desbloqueio, mas velocidade zero não prova estacionamento seguro.
- O desbloqueio deve exigir condição/confirmação de paragem segura e nunca incentivar uso do telemóvel em semáforos ou congestionamentos.
- GPS e transmissão de localização continuam activos durante o bloqueio.
- O bloqueio aplica-se à interface RotaKamba, não às SMS ou notificações de outras aplicações do telemóvel.

## 7. Comunidade de rotas

- Sugerir rota nova, corrigir rota, reportar rota inactiva, desvio, interrupção ou retoma.
- Adicionar pontos através de nomes de referências locais e/ou mapa.
- Guardar fonte, data, estado de validação e histórico de alterações.
- Estados sugeridos: por investigar, em validação, validado e desactualizado.
- Contribuições não verificadas não podem substituir silenciosamente dados validados.

## 8. Preços

- Separar preço habitual, preço observado recentemente e intervalo estimado.
- Associar preço a segmento e modalidade, não apenas à viagem inteira.
- Guardar observações, data, fonte, confirmações e histórico.
- Distinguir preço oficial de preço observado/praticado.
- Não inferir aumentos automáticos por chuva, trânsito ou procura: usar observações reais.
- Apresentar nível de confiança e data da última actualização.

## 9. Modalidades

- Candongueiro.
- Moto-táxi.
- Táxi de praça.
- Viatura ligeira.
- Autocarro formal.
- Outras modalidades configuráveis.

## 10. Administração

- Validar rotas, paragens, observações de preço e denúncias.
- Consultar histórico e auditoria.
- Gerir utilizadores, contribuições e estados de publicação.
- Monitorizar qualidade e actualidade dos dados.

## 11. Princípios transversais

- Privacidade e consentimento para localização.
- Minimização de dados pessoais.
- Segurança rodoviária acima da conveniência.
- Não apresentar informação incerta como facto.
- Registar timestamps e origem das informações.
- Conceber para conectividade instável e dispositivos modestos.
