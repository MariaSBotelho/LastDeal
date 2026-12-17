# Código-fonte do Projeto

Este diretório reúne os arquivos de implementação da plataforma **Last Deal**, organizados em três módulos principais:

* **`db/`**: Scripts SQL de criação e estruturação do banco de dados relacional (**MySQL**).
* **`back-end/`**: API RESTful desenvolvida em **Java 17** e **Spring Boot**, responsável pelas regras de negócio, autenticação e persistência via Spring Data JPA.
* **`front-end/`**: Aplicação web responsiva desenvolvida em **Next.js**, **React** e **TypeScript**.

---

## Como Executar

### 1. Banco de Dados (`db`)
Execute os scripts contidos na pasta `db/` no seu servidor **MySQL** para criar o esquema e as tabelas necessárias, e configure as credenciais em `back-end/src/main/resources/application.properties`.

### 2. Back-end (`back-end`)
Entre na pasta `back-end` e inicie a API via Maven (ou execute a classe `com.lastdeal.api.LastDealApplication` pela sua IDE):
```bash
./mvnw spring-boot:run
```

### 3. Front-end (`front-end`)
Entre na pasta `front-end`, instale as dependências e inicie o servidor de desenvolvimento:
```bash
npm install
npm run dev
```
