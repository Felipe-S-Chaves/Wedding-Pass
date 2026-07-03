-- ==========================================
-- USUÁRIOS
-- ==========================================

INSERT INTO users (full_name, cpf, mail, password, role)
VALUES
(
    'Administrador',
    '123.456.789-12',
    'admin@weddingpass.com',
    '123456',
    'admin'
),
(
    'Carlos Oliveira',
    '321.654.987-21',
    'cerimonial@weddingpass.com',
    '123456',
    'cerimonialist'
);

-- ==========================================
-- MESAS
-- ==========================================

INSERT INTO tables (capacity)
VALUES
(10),
(10),
(10),
(10),
(10),
(10),
(10),
(10),
(10),
(10);

-- ==========================================
-- CONVIDADOS - MESA 1
-- ==========================================

INSERT INTO guests
(first_name, last_name, phone, mail, table_number)
VALUES
('Pedro','Silva','51999990001','pedro.silva@email.com',1),
('Lucas','Souza','51999990002','lucas.souza@email.com',1),
('João','Oliveira','51999990003','joao.oliveira@email.com',1),
('Gabriel','Ferreira','51999990004','gabriel.ferreira@email.com',1),
('Matheus','Costa','51999990005','matheus.costa@email.com',1),
('Rafael','Martins','51999990006','rafael.martins@email.com',1),
('Bruno','Rodrigues','51999990007','bruno.rodrigues@email.com',1),
('Diego','Almeida','51999990008','diego.almeida@email.com',1),
('Felipe','Barbosa','51999990009','felipe.barbosa@email.com',1),
('Thiago','Rocha','51999990010','thiago.rocha@email.com',1);

-- ==========================================
-- CONVIDADOS - MESA 2
-- ==========================================

INSERT INTO guests
(first_name, last_name, phone, mail, table_number)
VALUES
('Mariana','Lima','51999990011','mariana.lima@email.com',2),
('Fernanda','Pereira','51999990012','fernanda.pereira@email.com',2),
('Juliana','Carvalho','51999990013','juliana.carvalho@email.com',2),
('Amanda','Ribeiro','51999990014','amanda.ribeiro@email.com',2),
('Camila','Gomes','51999990015','camila.gomes@email.com',2),
('Patrícia','Melo','51999990016','patricia.melo@email.com',2),
('Larissa','Teixeira','51999990017','larissa.teixeira@email.com',2),
('Natália','Araújo','51999990018','natalia.araujo@email.com',2),
('Beatriz','Correia','51999990019','beatriz.correia@email.com',2),
('Isabela','Castro','51999990020','isabela.castro@email.com',2);

-- ==========================================
-- CONVIDADOS - MESA 3
-- ==========================================

INSERT INTO guests
(first_name, last_name, phone, mail, table_number)
VALUES
('Eduardo','Moraes','51999990021','eduardo.moraes@email.com',3),
('Henrique','Dias','51999990022','henrique.dias@email.com',3),
('Leonardo','Vieira','51999990023','leonardo.vieira@email.com',3),
('Gustavo','Freitas','51999990024','gustavo.freitas@email.com',3),
('Vinícius','Campos','51999990025','vinicius.campos@email.com',3),
('Ricardo','Monteiro','51999990026','ricardo.monteiro@email.com',3),
('Daniel','Nascimento','51999990027','daniel.nascimento@email.com',3),
('Caio','Moreira','51999990028','caio.moreira@email.com',3),
('André','Farias','51999990029','andre.farias@email.com',3),
('Samuel','Pinto','51999990030','samuel.pinto@email.com',3);