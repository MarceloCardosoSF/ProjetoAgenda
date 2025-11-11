USE projetoAgenda;

INSERT INTO colaboradores (nome, cpf, email, senha)
VALUES
('Admin', '00000000000', 'admin@agenda.com', '123456');

INSERT INTO pessoas (nome, cpf)
VALUES
('João Silva', '12345678910'),
('Maria Santos', '22222222222'),
('Paulo Costa', '99999999999');

INSERT INTO agenda (pessoa_id, titulo, dataMarcada)
VALUES
(1, 'primeira consulta', '2025-02-20');
