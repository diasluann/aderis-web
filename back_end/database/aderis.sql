-- Execute no phpMyAdmin, aba SQL, ou importe este arquivo.
-- Rodar de novo apaga tudo e volta para os dados de teste.
DROP DATABASE IF EXISTS aderis_db;
CREATE DATABASE aderis_db CHARACTER SET utf8mb4;

USE aderis_db;

-- tipo: 'doutor' ou 'paciente'
CREATE TABLE usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  senha VARCHAR(50) NOT NULL,
  tipo VARCHAR(20) NOT NULL,
  especialidade VARCHAR(50) NOT NULL DEFAULT '',
  PRIMARY KEY (id)
);

-- quem e paciente de quem (um doutor tem varios pacientes e um paciente tem varios doutores)
CREATE TABLE vinculos (
  doutorId INT UNSIGNED NOT NULL,
  pacienteId INT UNSIGNED NOT NULL,
  PRIMARY KEY (doutorId, pacienteId)
);

-- cada plano guarda quem fez (doutorId) e para quem (pacienteId)
CREATE TABLE planos (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  doutorId INT UNSIGNED NOT NULL,
  pacienteId INT UNSIGNED NOT NULL,
  titulo VARCHAR(150) NOT NULL,
  PRIMARY KEY (id)
);

-- itens do plano (ex: refeicao 1, refeicao 2). feito: 0 = nao, 1 = sim
CREATE TABLE itens (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  planoId INT UNSIGNED NOT NULL,
  descricao VARCHAR(255) NOT NULL,
  feito TINYINT NOT NULL DEFAULT 0,
  PRIMARY KEY (id)
);

-- dados de teste (senha de todos: 123)
INSERT INTO usuarios (nome, email, senha, tipo, especialidade) VALUES
  ('Luan', 'luan@email.com', '123', 'doutor', 'Nutricionista'),
  ('Cauan', 'cauan@email.com', '123', 'doutor', 'Personal Trainer'),
  ('Marina', 'marina@email.com', '123', 'doutor', 'Psiquiatra'),
  ('João', 'joao@email.com', '123', 'paciente', ''),
  ('Neymar', 'neymar@email.com', '123', 'paciente', ''),
  ('Ana', 'ana@email.com', '123', 'paciente', ''),
  ('Luiz', 'luiz@email.com', '123', 'paciente', '');

-- João tem os 3 doutores, Neymar tem o Luan e o Cauan, Ana so tem a Marina, Luiz tem o Cauan e a Marina
INSERT INTO vinculos (doutorId, pacienteId) VALUES
  (1, 4), (2, 4), (3, 4),
  (1, 5), (2, 5),
  (3, 6),
  (2, 7), (3, 7);

INSERT INTO planos (doutorId, pacienteId, titulo) VALUES
  (1, 4, 'Dieta da semana'),
  (1, 4, 'Dieta do fim de semana'),
  (2, 4, 'Treino A'),
  (3, 4, 'Rotina de sono'),
  (1, 5, 'Dieta de jogo'),
  (2, 5, 'Treino de explosão'),
  (3, 6, 'Acompanhamento semanal'),
  (2, 7, 'Treino iniciante'),
  (3, 7, 'Diário de humor');

INSERT INTO itens (planoId, descricao, feito) VALUES
  (1, 'Café da manhã: pão integral e ovo', 1),
  (1, 'Almoço: arroz, feijão e frango', 1),
  (1, 'Jantar: salada e peixe', 0),
  (2, 'Café da manhã: frutas e iogurte', 0),
  (2, 'Almoço: livre, sem exagero', 0),
  (3, 'Esteira 20 minutos', 1),
  (3, 'Agachamento 3x12', 0),
  (3, 'Supino 3x10', 0),
  (4, 'Dormir antes das 23h', 0),
  (4, 'Sem celular 1h antes de dormir', 0),
  (5, 'Café da manhã: tapioca e ovos', 0),
  (5, 'Antes do jogo: macarrão e frango', 0),
  (6, 'Pique 10x30m', 0),
  (6, 'Salto na caixa 4x8', 0),
  (7, 'Anotar como foi o dia', 0),
  (7, 'Consulta toda segunda', 0),
  (8, 'Caminhada 30 minutos', 0),
  (8, 'Flexão 3x8', 0),
  (8, 'Abdominal 3x15', 0),
  (9, 'Anotar o humor de manhã e à noite', 0),
  (9, 'Consulta a cada 15 dias', 0);
