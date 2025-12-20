## 📦 Ordens de Serviço

- **POST** `/api/v1/orders`  
- **GET** `/api/v1/orders?page=1&limit=10`  
- **PATCH** `/api/v1/orders/{id}/status`  

### Headers obrigatórios
```
Authorization: Bearer <token>
```

---

## 🩺 Health Check

- **GET** `/api/v1/health`

---

## 🗄️ Persistência

- Banco de dados relacional (MySQL)
- ORM: Sequelize
- CRUD completo
- Paginação e ordenação
- Integridade e consistência de dados

---

## ⚠️ Tratamento de Erros

- Middleware global de exceções
- Mensagens claras de erro de negócio
- Uso adequado de códigos HTTP (`400`, `401`, `403`, `404`, `500`)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js
- MySQL
- npm

### Instalação
```bash
npm install
```

### Execução
```bash
npm run dev
```

### Banco de Dados
```sql
CREATE DATABASE exame;
```

---

## 🧪 Testes Manuais

Testes realizados utilizando **Thunder Client**:
- Login
- Criação de ordens
- Listagem de ordens
- Mudança de status
- Validação de regras de negócio
- Autorização por perfil

---

## 🧾 Versionamento

- Repositório Git público
- Commits incrementais e coerentes
- Histórico claro de desenvolvimento

---

## ✅ Conclusão

O projeto atende integralmente aos requisitos propostos no exame, demonstrando domínio de:
- Arquitetura de software
- APIs RESTful
- Segurança
- Persistência de dados
- Regras de negócio
