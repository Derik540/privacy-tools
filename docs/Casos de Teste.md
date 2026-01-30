## Casos de Teste — API de Catálogo de Assets

### 1. Cadastro de Assets (POST /assets)

**CT-01 — Criar asset com payload válido**

- **Tipo:** Funcional
- **Passos:** Enviar `POST /assets` com payload contendo todos os campos obrigatórios.
- **Resultado Esperado:** Retornar `HTTP 201`. Asset criado com status `ACTIVE`. Campos `tags` e `taxonomy` persistidos corretamente.

CT-02 — Criar asset sem campo obrigatório name

- **Tipo:** Negativo
- **Passos:** Enviar `POST /assets` omitindo o campo `name`.
- **Resultado Esperado:** Retornar `HTTP 400`. Mensagem de erro clara. O registro não deve existir no banco.

CT-03 — Criar asset com tags em formato inválido

- **Tipo:** Negativo
- **Passos:** Enviar `POST /assets` com o campo `tags` como `string` em vez de `array`.
- **Resultado Esperado:** Retornar `HTTP 400`. Erro de validação de tipo de dado.

CT-04 — Criar asset usando payload genérico (createRaw)

- **Tipo:** Negativo
- **Passos:** Enviar payload com estrutura totalmente divergente do esquema esperado.
- **Resultado Esperado:** Retornar `HTTP 400`. API deve impedir a persistência de dados inconsistentes.

CT-05 — Criar asset com campo extra não esperado

- **Tipo:** Negativo/Consistência
- **Passos:** Enviar `POST /assets` com campo adicional (ex: `extra_field: "test"`).
- **Resultado Esperado:** API deve ignorar o campo extra ou retornar erro, conforme documentação técnica.

---

### 2. Listagem e Filtros (GET /assets)

CT-06 — Listar assets sem filtros

- **Tipo:** Funcional
- **Passos:** Enviar `GET /assets` sem parâmetros de query.
- **Resultado Esperado:** Retornar `HTTP 200`. A lista deve conter apenas assets com status `ACTIVE`.

CT-07 — Listar assets filtrando por status INACTIVE

- **Tipo:** Funcional
- **Passos:** Enviar `GET /assets?status=INACTIVE`.
- **Resultado Esperado:** Retornar apenas assets que possuem o status `INACTIVE`.

**CT-08 — Listar assets filtrando por tag válida**

- **Tipo:** Funcional
- **Passos:** Enviar `GET /assets?tag=pii`.
- **Resultado Esperado:** Retornar apenas assets que contenham a tag informada no array de tags.

**CT-09 — Listar assets filtrando por taxonomy válida**

- **Tipo:** Funcional
- **Passos:** Enviar `GET /assets?taxonomy=finance`.
- **Resultado Esperado:** Retornar assets vinculados à taxonomia informada.

**CT-10 — Listar assets com combinação de filtros**

- **Tipo:** Funcional
- **Passos:** Enviar `GET /assets?status=ACTIVE&tag=pii`.
- **Resultado Esperado:** Retornar apenas assets que atendam a todos os critérios simultaneamente.

**CT-11 — Listar assets com filtro inválido**

- **Tipo:** Negativo
- **Passos:** Enviar `GET /assets?invalidParam=test`.
- **Resultado Esperado:** Retornar `HTTP 200` (ignorando o filtro) ou `HTTP 400`, mantendo a consistência da API.

---

### 3. Busca por ID e Estabilidade

**CT-12 — Buscar asset inexistente por ID**

- **Tipo:** Negativo
- **Passos:** Enviar `GET /assets/{id_inexistente}`.
- **Resultado Esperado:** Retornar `HTTP 404` com mensagem informativa.

**CT-13 — Prevenção de Erro Interno (500)**

- **Tipo:** Estabilidade
- **Passos:** Enviar `GET /assets?taxonomy=finance` e monitorar logs.
- **Resultado Esperado:** A API não deve retornar `HTTP 500`. Em caso de falha, deve gerar um `traceId` nos logs.

---

### 4. Performance, Persistência e Regressão

**CT-14 — Performance da listagem**

- **Tipo:** Performance
- **Passos:** Executar `GET /assets` em ambiente com grande volume de dados.
- **Resultado Esperado:** Tempo de resposta inferior a 2 segundos.

**CT-15 — Validar persistência no Banco de Dados**

- **Tipo:** Banco de Dados
- **Passos:** Criar asset via API e executar query `SELECT * FROM catalog_assets WHERE id = {id}`.
- **Resultado Esperado:** Dados no banco devem ser idênticos ao payload enviado. Campos `tags` e `taxonomy` devem ser do tipo `jsonb` ou `array`.

**CT-16 — Regressão de filtros (Pós-Hotfix)**

- **Tipo:** Regressão
- **Passos:** Reexecutar CT-08, CT-09 e CT-10 após alterações no código.
- **Resultado Esperado:** O comportamento dos filtros deve permanecer íntegro.
