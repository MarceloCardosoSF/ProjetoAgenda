const AgendaRepo = require("../repositorios/AgendaRepo");
const AgendaService = require("../services/AgendaService");

module.exports = {
  async index(req, res) {
    const itens = await AgendaRepo.findAll();
    return res.json(itens);
  },

async store(req, res) {
  try {
    let { pessoa_id, titulo, dataMarcada } = req.body;

// validações mínimas
    if (pessoa_id === undefined || !titulo || !dataMarcada) {
      return res.status(400).json({ erro: "Campos: pessoa_id, titulo e dataMarcada são obrigatórios." });
    }

    pessoa_id = Number(pessoa_id);
    if (!Number.isInteger(pessoa_id) || pessoa_id <= 0) {
      return res.status(400).json({ erro: "pessoa_id deve ser um inteiro válido." });
    }

    titulo = String(titulo).trim();
    if (!titulo) {
      return res.status(400).json({ erro: "titulo não pode ser vazio." });
    }

//checagem do formato
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dataMarcada))) {
      return res.status(400).json({ erro: "dataMarcada deve estar no formato YYYY-MM-DD." });
    }

    const created = await AgendaService.criar({ pessoa_id, titulo, dataMarcada });
    return res.status(201).json(created);

  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: "Já existe agendamento para esta pessoa nesta data/horário." });
    }
    return res.status(e.status || 500).json({ erro: e.message || "Erro ao criar agenda" });
  }
},
  async delete(req, res) {
    const { id } = req.params;
    await AgendaRepo.delete(id);
    return res.status(204).send();
  }
};