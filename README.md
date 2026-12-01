# Gerenciamento de Chamados

Aluno: Leonardo Teles

## API

```powershell
cd API
dotnet restore
dotnet run --urls http://localhost:5000
```

## Front-end

Em outro terminal, na pasta principal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Acesse http://localhost:5173.

Banco: Leonardo_Teles.db (criado ao executar a API).
Testes: API/Tests/chamado.http.
