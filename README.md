# Agendamento Petshop

Schedule pet appointments, prevent overlaps and cancel visits.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

Single local calendar with one-hour slots. Use sample contact information only.

## Project structure

Page content stays in the document. Styles and bundled images are served from assets. Interactive behavior lives in src/ui. Pure rules live in src/domain.

## Verification

Run `node --test tests/*.mjs`.

<!-- fluxo -->
## Fluxo da aplicação

Escolha a data e cadastre o banho de Luna às 10h. A agenda mostra o serviço e o tutor. O horário fica ocupado até o cancelamento.

**1. Agenda do dia e formulário**

![Agenda do dia e formulário](docs/fluxo/1.png)

**2. Atendimento agendado com opção de cancelar**

![Atendimento agendado com opção de cancelar](docs/fluxo/2.png)
<!-- /fluxo -->
