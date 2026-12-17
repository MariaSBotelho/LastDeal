-- Executar uma única vez, após fazer backup do banco last_deal_db.
USE last_deal_db;
ALTER TABLE tb_product ADD COLUMN weight_grams INT NULL;
-- Produtos anteriores permanecem sem peso até edição pelo estabelecimento.
-- Os produtos com status RETIRADO são contados como alimentos efetivamente retirados.
