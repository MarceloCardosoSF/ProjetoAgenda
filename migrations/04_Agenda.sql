USE projetoAgenda;

CREATE TABLE agenda (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pessoa_id INT NOT NULL,
    titulo VARCHAR(120) NOT NULL,
    dataMarcada DATE NOT NULL,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    -- flagando unique em pessoaID e dataMarcada para os services
    CONSTRAINT uq_agenda_unica UNIQUE (pessoa_id, dataMarcada),


    CONSTRAINT fk_agenda_pessoa
        FOREIGN KEY (pessoa_id) REFERENCES pessoas(pessoas_id)
        ON DELETE CASCADE
);
