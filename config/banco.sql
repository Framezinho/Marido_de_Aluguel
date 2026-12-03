CREATE DATABASE IF NOT EXISTS marido_aluguel;
USE marido_aluguel;

CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    cidade VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS prestadores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    preco_hora DECIMAL(10,2) NOT NULL,
    avaliacao DECIMAL(3,2) DEFAULT 5,
    disponivel BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS prestador_categoria (
    prestador_id INT,
    categoria_id INT,
    PRIMARY KEY(prestador_id,categoria_id),
    FOREIGN KEY(prestador_id) REFERENCES prestadores(id),
    FOREIGN KEY(categoria_id) REFERENCES categorias(id)
);

CREATE TABLE IF NOT EXISTS agendamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT,
    prestador_id INT,
    endereco VARCHAR(255) NOT NULL,
    data_hora DATETIME NOT NULL,
    modalidade ENUM('imediato','agendado') NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    status ENUM('pendente','concluido','cancelado') DEFAULT 'pendente',
    FOREIGN KEY(cliente_id) REFERENCES clientes(id),
    FOREIGN KEY(prestador_id) REFERENCES prestadores(id)
);

CREATE TABLE IF NOT EXISTS avaliacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT,
    prestador_id INT,
    nota INT NOT NULL,
    comentario TEXT,
    FOREIGN KEY(cliente_id) REFERENCES clientes(id),
    FOREIGN KEY(prestador_id) REFERENCES prestadores(id)
);

INSERT IGNORE INTO clientes (id, nome, telefone, cidade) VALUES
    (1, 'Maria Oliveira', '11999999999', 'São Paulo');

INSERT IGNORE INTO categorias (id, nome) VALUES
    (1, 'Elétrica'),
    (2, 'Hidráulica'),
    (3, 'Jardinagem'),
    (4, 'Ar-condicionado'),
    (5, 'Pintura'),
    (6, 'Marcenaria'),
    (7, 'Montagem de móveis'),
    (8, 'Limpeza residencial'),
    (9, 'Alvenaria'),
    (10, 'Serralheria'),
    (11, 'Chaveiro'),
    (12, 'Instalação de câmeras'),
    (13, 'Manutenção de eletrodomésticos'),
    (14, 'Instalação de TV'),
    (15, 'Reparos gerais'),
    (16, 'Instalação de pisos'),
    (17, 'Gesso e Drywall'),
    (18, 'Vidraçaria'),
    (19, 'Limpeza de piscinas'),
    (20, 'Manutenção de telhados'),
    (21, 'Desentupimento'),
    (22, 'Dedetização'),
    (23, 'Instalação de cortinas e persianas'),
    (24, 'Informática e redes'),
    (25, 'Limpeza de estofados');

INSERT IGNORE INTO prestadores (id, nome, cidade, preco_hora, avaliacao, disponivel) VALUES
    (1, 'José Pedro', 'São Paulo', 100.00, 4.7, TRUE),
    (2, 'Ana Souza', 'São Paulo', 120.00, 4.9, TRUE);

INSERT IGNORE INTO prestador_categoria (prestador_id, categoria_id) VALUES
    (1, 1),
    (1, 2),
    (2, 1),
    (2, 3);

INSERT IGNORE INTO agendamentos (id, cliente_id, prestador_id, endereco, data_hora, modalidade, valor, status) VALUES
    (1, 1, 2, 'Rua das Flores, 250 - Centro', '2026-07-05 14:30:00', 'agendado', 120.00, 'pendente');

INSERT IGNORE INTO avaliacoes (id, cliente_id, prestador_id, nota, comentario) VALUES
    (1, 1, 2, 5, 'Serviço excelente');

