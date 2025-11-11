Use projetoAgenda;

CREATE TABLE colaboradores (
  colaboradores_id INT AUTO_INCREMENT PRIMARY KEY,
  nome         VARCHAR(120)       NOT NULL,
  cpf          VARCHAR(14)        NOT NULL UNIQUE,
  email        VARCHAR(120)       UNIQUE,
  senha   VARCHAR(120)       NOT NULL, 
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);