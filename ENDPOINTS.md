# Documentação de Endpoints

## Base URL
- Local: `http://localhost:3000`
- Prefixo da API: `/api`

## Resumo

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Autentica usuário e retorna token numérico |
| POST | `/api/votes/confirm` | Registra voto do usuário autenticado por token |
| POST | `/api/votes/status` | Verifica se usuário autenticado já votou e retorna os IDs |

---

## 1) Login

### `POST /api/auth/login`
Autentica um usuário com `login` e `password`.

### Body (JSON)
```json
{
  "login": "usuario",
  "password": "123456"
}
```

### Regras
- `login` é obrigatório.
- `password` é obrigatório.
- Quando autenticado, o backend gera um `token` inteiro entre 0 e 100 e salva no usuário.

### Respostas

#### 200 OK
```json
{
  "message": "Autenticação realizada com sucesso.",
  "userId": 1,
  "token": 42
}
```

#### 400 Bad Request
```json
{
  "message": "Login e senha são obrigatórios."
}
```

#### 401 Unauthorized
```json
{
  "message": "Credenciais inválidas."
}
```

#### 500 Internal Server Error
```json
{
  "error": "Erro interno do servidor."
}
```

### Exemplo cURL
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "login": "usuario",
    "password": "123456"
  }'
```

---

## 2) Confirmar voto

### `POST /api/votes/confirm`
Registra o voto do usuário, validando `token`.

### Body (JSON)
```json
{
  "userId": 1,
  "movieId": 10,
  "directorId": 5,
  "token": 42
}
```

### Regras
- Campos obrigatórios: `userId`, `movieId`, `directorId`, `token`.
- O `token` enviado deve ser igual ao token salvo para o usuário.
- Um usuário só pode votar uma vez (restrição de unicidade no banco).

### Respostas

#### 200 OK
```json
{
  "message": "Voto registrado com sucesso."
}
```

#### 400 Bad Request (campos faltando)
```json
{
  "message": "Todos os campos são obrigatórios."
}
```

#### 400 Bad Request (voto duplicado)
```json
{
  "message": "Este usuário já registrou um voto."
}
```

#### 401 Unauthorized
```json
{
  "message": "Token inválido."
}
```

#### 404 Not Found
```json
{
  "message": "Usuário não encontrado."
}
```

#### 500 Internal Server Error
```json
{
  "message": "Erro interno do servidor."
}
```

### Exemplo cURL
```bash
curl -X POST http://localhost:3000/api/votes/confirm \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "movieId": 10,
    "directorId": 5,
    "token": 42
  }'
```

---

## 3) Status do voto

### `POST /api/votes/status`
Verifica se o usuário autenticado já possui voto registrado.

### Body (JSON)
```json
{
  "userId": 1,
  "token": 42
}
```

### Regras
- Campos obrigatórios: `userId`, `token`.
- O `token` enviado deve ser igual ao token salvo para o usuário.
- Se o usuário tiver voto, retorna `movieId` e `directorId` registrados.

### Respostas

#### 200 OK (ainda não votou)
```json
{
  "hasVoted": false,
  "message": "Usuário ainda não registrou voto."
}
```

#### 200 OK (já votou)
```json
{
  "hasVoted": true,
  "movieId": 10,
  "directorId": 15
}
```

#### 400 Bad Request
```json
{
  "message": "userId e token são obrigatórios."
}
```

#### 401 Unauthorized
```json
{
  "message": "Token inválido."
}
```

#### 404 Not Found
```json
{
  "message": "Usuário não encontrado."
}
```

#### 500 Internal Server Error
```json
{
  "message": "Erro interno do servidor."
}
```

### Exemplo cURL
```bash
curl -X POST http://localhost:3000/api/votes/status \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "token": 42
  }'
```

---

## Observações
- A API usa JSON (`Content-Type: application/json`).
- O servidor está configurado para escutar em `0.0.0.0:3000`.
- Não há expiração de token implementada no estado atual do projeto.
