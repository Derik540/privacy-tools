# Sistema de Catálogo de Assets

O **objetivo** deste plano de testes é validar a funcionalidade de catálogo, pesquisa e gerenciamento de assets, assegurando que as regras de negócio, filtros, validações de payload, persistência em banco de dados e tratamento de erros estejam funcionando conforme o esperado.

## Escopo

- API de gerenciamento de assets

- Cadastro `(POST/assets)`

- Listagem `(GET/assets)`
  - **Filtros** por **tag**, **taxonomy**, **status** e **q**

- Busca de asset por ID `(GET /assets/{id})`

- Validação das regras de status `(ACTIVE / INACTIVE)`

- Validação de payload e mensagens de erro

- Validação de persistência em banco de dados

- Análise de logs para erros simulados

- Definição de cenários de regressão para `hotfix/release`

## Regras de Negócio

Cada asset possui os seguintes atributos:

- id

- name

- type

- tag

- taxonomy[]

- status

- status

- createdAt

---

- **Assets com status INACTIVE:**
  - Não devem aparecer na listagem padrão

  - Devem aparecer somente quando filtrados

  - Campos obrigatórios devem ser validados no cadastro

  - Filtros devem funcionar de forma combinada

  - A API deve retornar códigos HTTP apropriados (2xx, 4xx, 5xx)

## Risco de validação

- Risco de validação inadequada de payload, permitindo o cadastro de assets com campos obrigatórios ausentes ou tipos de dados inválidos.

- Risco de inconsistência de dados no armazenamento de campos `tags` e `taxonomy`, devido à aceitação de payloads genéricos.
- Risco de violação da regra de negócio caso assets com status INACTIVE sejam retornados na listagem padrão.

- Risco de comportamento inesperado na listagem de assets devido à aceitação de filtros dinâmicos.

- Risco de erro interno (HTTP 500) ao aplicar filtros específicos ou combinações de filtros.

- Risco de regressão funcional após alterações em validações de payload ou filtros de busca.

## Estratégia de testes

### Testes funcionais

- Validação das regras de negócio

- Fluxos positivos e negativos

- Validação de mensagens de erro

### Testes de API

- Execução via Playwright (APIRequestContext)

- Testes automatizados para:

- Cadastro

- Listagem com e sem filtros

- Busca por ID

- Validação de status HTTP e payload de resposta

### Testes em Banco de Dados

- Validação da persistência dos dados criados via API

- Verificação de campos armazenados como `jsonb`

- Consultas SQL para contagem, busca e detecção de duplicidade

### Testes de Regressão

- Checklist focado em:

- Filtros por tag e taxonomy

- Validação de payload

- Performance da listagem

- Execução obrigatória antes de releases e hotfixes

### Ambiente de Teste

- Ambiente: **Staging**

- Ferramentas:
  - Playwright (API)

  - Postman (exploratório)

  - Banco de dados PostgreSQL

  - Logs de aplicação habilitados

  - Acesso aos logs de banco de dados

### Critérios de Parada

- 100% dos cenários planejados executados

- Bugs documentados e evidenciados

- Evidências de testes armazenadas

- Checklist de regressão revisado
