## Etapa de descoberta do erro

1. `GET /assets?taxonomy=financas` confimaria o erro `status 500`

2.  Verificar se ele ocorre de maneira de maneira deterministica ou de forma esporádica

## Verificação de logs

1. **Logs associados ao traceId: `abc`**

   - Stacktrace completo do erro

   - Ponto exato da falha:

   - Camada de controller

   - Service

   - Repository

## Verificação no banco de dados

  - Nos logs do banco, eu verificaria:

  - Queries executadas no momento do erro

  - Erros de sintaxe SQL

## Como usar o traceId na investigação?

- O traceId é usado para correlacionar eventos entre sistemas.

- Eu usaria o traceId para:

- Localizar o erro exato nos logs da aplicação

- Seguir o fluxo completo da requisição:

- Entrada na API

- Processamento

- Query no banco

- Retorno de erro

- Verificar se o erro se repete com o mesmo traceId ou em outras requisições