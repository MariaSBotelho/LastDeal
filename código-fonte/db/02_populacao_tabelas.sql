-- Consulta para métricas gerais de sustentabilidade (total de itens salvos)
SELECT COUNT(*) AS total_alimentos_salvos 
FROM tb_product 
WHERE status = 'SOLD';

-- Consulta para métricas de sustentabilidade por estabelecimento parceiro
SELECT c.name, COUNT(p.id) AS total_alimentos_salvos
FROM tb_company c
JOIN tb_product p ON p.company_id = c.id
WHERE p.status = 'SOLD'
GROUP BY c.id, c.name;

-- Consulta das tabelas
select * from tb_product;
select * from tb_company;
select * from tb_profile;
select * from tb_auth;
select * from tb_category;
select * from tb_sector;

-- população banco de dados --

USE last_deal_db;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE tb_product;
TRUNCATE TABLE tb_company;
TRUNCATE TABLE tb_profile;
TRUNCATE TABLE tb_auth;
TRUNCATE TABLE tb_category;
TRUNCATE TABLE tb_sector;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. SETORES (tb_sector)
INSERT INTO tb_sector (id, name, description) VALUES
('SEC-01', 'Panificação e Confeitaria', 'Padarias, confeitarias e panificadoras de bairro'),
('SEC-02', 'Hortifrúti e Feiras', 'Sacolões, quitandas e produtores locais de hortaliças'),
('SEC-03', 'Mercearia e Empório', 'Pequenos mercados, armazéns e empórios de bairro'),
('SEC-04', 'Laticínios e Queijarias', 'Casas de queijo, frios fatiados e laticínios');

-- 2. CATEGORIAS (tb_category)
INSERT INTO tb_category (id, name, description) VALUES
('CAT-01', 'Pães e Salgados', 'Pães franceses, pães artesanais, salgados e folhados'),
('CAT-02', 'Bolos e Doces', 'Bolos caseiros fatiados, roscas, tortas e doces'),
('CAT-03', 'Frutas e Verduras', 'Legumes, verduras frescas e frutas maduras para consumo rápido'),
('CAT-04', 'Frios e Queijos', 'Queijo minas frescal, queijos curados e frios fatiados'),
('CAT-05', 'Mercearia Básica', 'Grãos, biscoitos artesanais, cafés e itens de despensa'),
('CAT-06', 'Sucos e Lácteos', 'Iogurtes frescos, leites pasteurizados e sucos naturais do dia');

-- 3. AUTENTICAÇÃO (tb_auth) - Senha: 'senha123'
INSERT INTO tb_auth (id, credential, password_digest, change_password_token, role) VALUES
('AUT-01', 'admin@lastdeal.com', '$2a$10$wE8qfLz7Y2YqgC2xH8.Y6OM0Zl8W4zL3Q6A8hI3J5rB2g7K9eM6Wa', NULL, 'ROLE_ADMIN'),
('AUT-02', 'padariabarreiro@padaria.com', 'PadariaBarreiro123', NULL, 'ROLE_COMPANY'),
('AUT-03', 'abc@sacolao.com', 'Abcatacado123', NULL, 'ROLE_COMPANY'),
('AUT-04', 'bh@supermercado.com', 'SupermercadoBh123', NULL, 'ROLE_COMPANY'),
('AUT-05', 'bemquetem@emporio.com', 'Bemquetem123', NULL, 'ROLE_COMPANY'),
('AUT-06', 'padariadiamante@padaria.com', 'PadariaDiamante123', NULL, 'ROLE_COMPANY');

-- 4. PERFIS (tb_profile)
INSERT INTO tb_profile (id, auth_id) VALUES
('PRO-01', 'AUT-01'),
('PRO-02', 'AUT-02'),
('PRO-03', 'AUT-03'),
('PRO-04', 'AUT-04'),
('PRO-05', 'AUT-05'),
('PRO-06', 'AUT-06');

-- 5. EMPRESAS (tb_company)
INSERT INTO tb_company (id, profile_id, sector_id, name, description, address_cep, address_street, address_neighbor, address_number, address_city, address_uf, address_complement, cnpj, whatsapp, website, status) VALUES
('COM-01', 'PRO-02', 'SEC-01', 'Padaria Barreiro', 'Padaria tradicional do Cardoso com fornadas diárias e quitandas artesanais', '30626-480', 'R. Barão de Monte Alto', 'Cardoso', '31', 'Belo Horizonte', 'MG', NULL, '12.345.678/0001-90', '31988881111', NULL, 'ATIVO'),
('COM-02', 'PRO-03', 'SEC-03', 'ABC Atacado e Varejo Barreiro', 'Atacado e varejo com variedade de mercearia, hortifrúti e itens essenciais', '30640-060', 'Rua Barão de Coromandel', 'Barreiro', '1143', 'Belo Horizonte', 'MG', NULL, '23.456.789/0001-01', '31988882222', NULL, 'ATIVO'),
('COM-03', 'PRO-04', 'SEC-03', 'SUPERMERCADOS BH', 'Rede de supermercados com ampla seleção de alimentos e ofertas diárias', '30640-070', 'Av. Afonso Vaz de Melo', 'Barreiro', '465', 'Belo Horizonte', 'MG', NULL, '34.567.890/0001-12', '31988883333', NULL, 'ATIVO'),
('COM-04', 'PRO-05', 'SEC-02', 'Bem Que Tem Hortimercado', 'Hortifrúti e empório com produtos frescos, frutas selecionadas e legumes', '30640-000', 'Av. Sinfrônio Brochado', 'Barreiro', '625', 'Belo Horizonte', 'MG', NULL, '45.678.901/0001-23', '31988884444', NULL, 'ATIVO'),
('COM-05', 'PRO-06', 'SEC-01', 'Padaria Diamante', 'Panificação artesanal, pães frescos, roscas e bolos caseiros no Miramar', '30644-010', 'Rua Hoffman', 'Miramar (Barreiro)', '988', 'Belo Horizonte', 'MG', NULL, '56.789.012/0001-34', '31988885555', NULL, 'ATIVO');

-- 6. PRODUTOS (tb_product) - 31 Itens
-- Padaria Barreiro (COM-01)
INSERT INTO tb_product (id, company_id, category_id, name, description, price_old, price_current, due_date, status) VALUES
('PRD-01', 'COM-01', 'CAT-01', 'Pão Francês Tradicional (Pacote 500g)', 'Pães crocantes da fornada da manhã, prontos para consumo', 8.50, 3.40, CURDATE(), 'PUBLICADO'),
('PRD-02', 'COM-01', 'CAT-01', 'Croissant de Frango com Requeijão (2 un)', 'Assados do meio-dia em massa folhada crocante', 14.00, 6.00, CURDATE(), 'PUBLICADO'),
('PRD-03', 'COM-01', 'CAT-02', 'Bolo de Cenoura com Calda de Chocolate', 'Bolo caseiro fatiado fresco sem conservantes', 18.00, 8.50, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO'),
('PRD-04', 'COM-01', 'CAT-01', 'Baguete com Crosta de Parmesão', 'Baguete fresca com queijo crocante ralado', 9.00, 4.00, CURDATE(), 'PUBLICADO'),
('PRD-05', 'COM-01', 'CAT-01', 'Broa de Milho Mineira com Erva-Doce (4 un)', 'Broa caseira de milho moído na pedra', 12.00, 5.00, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO'),
('PRD-06', 'COM-01', 'CAT-02', 'Sonho Recheado com Baunilha (3 un)', 'Massa fofa frita da manhã com creme artesanal', 15.00, 6.50, CURDATE(), 'PUBLICADO');

-- ABC Atacado e Varejo Barreiro (COM-02)
INSERT INTO tb_product (id, company_id, category_id, name, description, price_old, price_current, due_date, status) VALUES
('PRD-07', 'COM-02', 'CAT-05', 'Biscoito Cream Cracker Especial (400g)', 'Lote próximo do vencimento, embalagem intacta e crocante', 6.20, 2.80, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PUBLICADO'),
('PRD-08', 'COM-02', 'CAT-05', 'Café Torrado e Moído Tradicional (500g)', 'Embalagem a vácuo íntegra, lote promocional de giro rápido', 18.90, 9.90, DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'PUBLICADO'),
('PRD-09', 'COM-02', 'CAT-05', 'Arroz Branco Tipo 1 (1kg)', 'Pacote fracionado sem avarias, ideal para consumo imediato', 7.50, 3.80, DATE_ADD(CURDATE(), INTERVAL 5 DAY), 'PUBLICADO'),
('PRD-10', 'COM-02', 'CAT-05', 'Macarrão Espaguete com Ovos (500g)', 'Massa de sêmola com ovos, pacote fechado de fábrica', 4.80, 2.20, DATE_ADD(CURDATE(), INTERVAL 4 DAY), 'PUBLICADO'),
('PRD-11', 'COM-02', 'CAT-05', 'Azeite de Oliva Extravirgem (500ml)', 'Garrafa de vidro lacrada, último lote de fornecedor', 32.00, 15.50, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PUBLICADO'),
('PRD-12', 'COM-02', 'CAT-04', 'Queijo Muçarela Peça Inteira (500g)', 'Peça refrigerada fechada, consumo nos próximos dias', 24.00, 11.90, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO');

-- SUPERMERCADOS BH (COM-03)
INSERT INTO tb_product (id, company_id, category_id, name, description, price_old, price_current, due_date, status) VALUES
('PRD-13', 'COM-03', 'CAT-06', 'Iogurte Natural Integral (Garrafa 850g)', 'Iogurte fresco refrigerado da data, consumo recomendado para hoje', 11.50, 4.90, CURDATE(), 'PUBLICADO'),
('PRD-14', 'COM-03', 'CAT-04', 'Queijo Prato Fatiado Bandeja (200g)', 'Fatiado do dia na câmara fria, embalagem selada', 13.00, 5.80, CURDATE(), 'PUBLICADO'),
('PRD-15', 'COM-03', 'CAT-04', 'Peito de Peru Defumado Fatiado (150g)', 'Frios selecionados fatiados no balcão de laticínios', 12.50, 5.50, CURDATE(), 'PUBLICADO'),
('PRD-16', 'COM-03', 'CAT-06', 'Suco Integral de Uva Tinto (1L)', 'Garrafa lacrada sem conservantes, lote com vencimento próximo', 16.00, 7.90, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PUBLICADO'),
('PRD-17', 'COM-03', 'CAT-05', 'Molho de Tomate Tradicional Sachê (300g - 2 un)', 'Kit com dois sachês para consumo rápido em receitas caseiras', 7.00, 3.00, DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'PUBLICADO'),
('PRD-18', 'COM-03', 'CAT-06', 'Leite Pasteurizado Integral Tipo A (1L)', 'Leite fresco em garrafa da remessa matutina', 6.50, 2.90, CURDATE(), 'PUBLICADO');

-- Bem Que Tem Hortimercado (COM-04)
INSERT INTO tb_product (id, company_id, category_id, name, description, price_old, price_current, due_date, status) VALUES
('PRD-19', 'COM-04', 'CAT-03', 'Banana Prata Madura (Cacho 1,2kg)', 'Bananas no ponto perfeito e doces para consumo ou vitaminas', 8.00, 3.20, CURDATE(), 'PUBLICADO'),
('PRD-20', 'COM-04', 'CAT-03', 'Tomate Italiano Selecionado (Bandeja 1kg)', 'Tomates maduros ideais para molho caseiro ou saladas imediatas', 10.50, 4.50, CURDATE(), 'PUBLICADO'),
('PRD-21', 'COM-04', 'CAT-03', 'Manga Palmer Doce (2 un grandes)', 'Frutas maduras e suculentas colhidas prontas para consumo', 9.00, 3.90, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO'),
('PRD-22', 'COM-04', 'CAT-03', 'Alface Americana Hidropônica (2 pés)', 'Hortaliças frescas da manhã de colheita diária', 7.00, 2.80, CURDATE(), 'PUBLICADO'),
('PRD-23', 'COM-04', 'CAT-03', 'Cenoura Especial Selecionada (Pacote 1kg)', 'Cenouras frescas limpas prontas para refogados ou sopas', 6.50, 2.50, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PUBLICADO'),
('PRD-24', 'COM-04', 'CAT-03', 'Maçã Fuji Nacional (Bandeja 800g)', 'Maçãs doces e firmes em porção familiar prática', 9.50, 4.20, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PUBLICADO');

-- Padaria Diamante (COM-05)
INSERT INTO tb_product (id, company_id, category_id, name, description, price_old, price_current, due_date, status) VALUES
('PRD-25', 'COM-05', 'CAT-01', 'Pão Doce com Creme e Coco (4 un)', 'Massa fofa assada pela manhã com recheio de confeiteiro', 11.00, 4.80, CURDATE(), 'PUBLICADO'),
('PRD-26', 'COM-05', 'CAT-02', 'Rosca Mineira Trançada com Leite Condensado', 'Rosca artesanal caseira de tabuleiro fatiada', 16.50, 7.50, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO'),
('PRD-27', 'COM-05', 'CAT-01', 'Pão de Queijo Tradicional Congelado/Assado (6 un)', 'Pão de queijo quentinho com queijo canastra ralado', 12.00, 5.50, CURDATE(), 'PUBLICADO'),
('PRD-28', 'COM-05', 'CAT-02', 'Bolo de Fubá Cremoso com Goiabada', 'Bolo caseiro de milho com cubos de goiabada derretida', 17.00, 8.00, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'PUBLICADO'),
('PRD-29', 'COM-05', 'CAT-01', 'Pão de Batata Recheado com Catupiry (2 un)', 'Pães salgados assados no turno do almoço', 13.50, 6.00, CURDATE(), 'PUBLICADO'),
('PRD-30', 'COM-05', 'CAT-02', 'Torta de Limão com Merengue (Fatia generosa)', 'Sobremesa do dia com base crocante e creme azedinho', 14.00, 6.50, CURDATE(), 'PUBLICADO');