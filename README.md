# Complete Project

API example with Books, CDs, DVDs and Authors.

Features:
- CRUD for Authors, Books, CDs, DVDs
- Each Book/CD/DVD references an Author
- Public GET endpoints
- POST/PUT/DELETE require authentication (JWT)
2. Start MongoDB (locally or provide Atlas URI in `.env`).
3. Install deps and start:

```powershell
cd complete_project
npm install
# Projeto: Library API

API simples para gerenciar Authors, Books, CDs e DVDs com autenticação JWT.

**Principais funcionalidades**
- CRUD para Authors, Books, CDs e DVDs
- Cada Book/CD/DVD referencia um Author
- Endpoints GET são públicos
- POST/PUT/DELETE exigem autenticação via JWT
- Endpoints de registro/login para obter o token

**Pré-requisitos**
- Node.js (v14+ recomendado) e `npm`
- MongoDB local ou remoto (Docker, MongoDB Atlas, etc.)

**Arquivo de configuração**
- Copie o exemplo e ajuste as variáveis:
	- `cp .env.example .env` (ou crie `.env` na raiz)
	- Valores importantes em `.env`:
		- `MONGODB_URI` — string de conexão (ex.: `mongodb://localhost:27017/library_db`)
		- `PORT` — porta do servidor (padrão `3000`)
		- `JWT_SECRET` — segredo para assinar tokens (use uma chave forte)

**Instalação e execução**
1. Abra um terminal na pasta do projeto:

```powershell
cd "C:\Users\lucas\Downloads\PROJETO DESENVOLVIMENTO WEB"
npm install
```

2. Se for usar MongoDB pelo Docker (opcional):

```powershell
docker run -d --name mongodb -p 27017:27017 -v C:\data\mongodb:/data/db mongo:latest
```

3. Inicie o servidor (desenvolvimento):

```powershell
npm run dev
```

ou em produção:

```powershell
npm start
```

Ao iniciar corretamente, o console exibirá `Connected to MongoDB` e `Server running on port 3000`.

**Como testar a API (curl / PowerShell / Postman)**

1) Teste a rota raiz (pública):

PowerShell (Invoke-RestMethod):
```powershell
Invoke-RestMethod -Uri http://localhost:3000/ -Method Get
```

ou usando `curl.exe`:
```powershell
curl.exe http://localhost:3000/
```

Resposta esperada:
```json
{"message":"Library API"}
```

2) Registrar usuário (POST /auth/register)

PowerShell:
```powershell
Invoke-RestMethod -Uri http://localhost:3000/auth/register -Method Post -ContentType 'application/json' -Body (@{ username='seuNome'; email='seu@email.com'; password='senha' } | ConvertTo-Json)
```

3) Fazer login e obter token (POST /auth/login)

PowerShell:
```powershell
$login = Invoke-RestMethod -Uri http://localhost:3000/auth/login -Method Post -ContentType 'application/json' -Body (@{ email='seu@email.com'; password='senha' } | ConvertTo-Json)
$token = $login.token
Write-Output $token
```

4) Criar um Author (rota protegida)

PowerShell (use o token retornado):
```powershell
Invoke-RestMethod -Uri http://localhost:3000/authors -Method Post -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -Body (@{ name='Nome Autor'; bio='Breve biografia' } | ConvertTo-Json)
```

5) Listar Authors (público)

```powershell
Invoke-RestMethod -Uri http://localhost:3000/authors -Method Get
```

6) Criar Book/CD/DVD (rota protegida)

Exemplo para criar um livro (substitua `authorId` pelo `_id` retornado ao criar o author):

```powershell
Invoke-RestMethod -Uri http://localhost:3000/books -Method Post -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -Body (@{ title='Título'; author='authorId'; year=2022; description='Descrição' } | ConvertTo-Json)
```

7) Usando Postman
- Importe cURL ou crie requests manualmente.
- Para rotas protegidas, em `Authorization` selecione `Bearer Token` e cole o token.

**Endpoints principais**
- `POST /auth/register` — { username, email, password }
- `POST /auth/login` — { email, password } → retorna `{ token }`
- `GET /authors`, `GET /authors/:id`, `POST /authors` (protegido), `PUT/DELETE /authors/:id` (protegido)
- `GET /books`, `GET /books/:id`, `POST /books` (protegido), `PUT/DELETE /books/:id` (protegido)
- Mesma estrutura para `/cds` e `/dvds`.

**Problemas comuns**
- Erro de conexão com MongoDB: verifique se o container/serviço Mongo está rodando e se `MONGODB_URI` está correto.
- Porta ocupada: altere `PORT` no `.env` ou mate o processo que usa a porta.
- Erros 401/403 em rotas protegidas: verifique o header `Authorization: Bearer <token>`.

**Limpeza de dados de teste**
Se desejar remover os dados criados durante testes, você pode usar o MongoDB Compass, `mongo` shell, ou rodar requisições DELETE para os recursos (rotas protegidas).

---

Se quiser, eu posso também gerar uma coleção do Postman (`postman_collection.json`) com os requests já preenchidos. Diga se quer que eu gere.
