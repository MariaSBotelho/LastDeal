# Banco de Dados (MySQL)

Este diretório reúne os scripts SQL responsáveis pela criação, carga inicial e evolução da estrutura relacional **MySQL** do projeto **LastDeal**.

## Ordem de Execução

Execute os scripts na sequência abaixo em um cliente MySQL (como MySQL Workbench ou terminal):

1. **`01_criacao_tabelas.sql`** — Cria o banco de dados e as tabelas principais da aplicação: `TB_AUTH`, `TB_PROFILE`, `TB_COMPANY`, `TB_SECTOR`, `TB_PRODUCT` e `TB_CATEGORY`.
2. **`02_populacao_tabelas.sql`** — Insere os dados iniciais (setores, categorias, estabelecimentos e ofertas de exemplo) para testes e demonstração.
3. **`03_melhoria_impacto.sql`** — Adiciona as estruturas de controle de reservas e o registro para contabilizar o total de alimentos salvos do descarte (peso retirado).

> **Atenção:** respeite a ordem numérica dos arquivos para evitar erros de dependência entre tabelas, dados iniciais e evoluções do esquema.

## Execução via Terminal (Opcional)

Caso prefira rodar os scripts diretamente pela linha de comando:

```bash
mysql -u seu_usuario -p < 01_criacao_tabelas.sql
mysql -u seu_usuario -p < 02_populacao_tabelas.sql
mysql -u seu_usuario -p < 03_melhoria_impacto.sql
