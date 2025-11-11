const AgendaRepo = require("../repositorios/AgendaRepo");

module.exports = {
  async criar({ pessoa_id, titulo, dataMarcada }) {
    const conflito = await AgendaRepo.findConflict(pessoa_id, dataMarcada);
    if (conflito) {
      const err = new Error("Já existe agendamento para esta pessoa neste horário/data.");
      err.status = 409; // conflito
      throw err;
    }
    const id = await AgendaRepo.create({ pessoa_id, titulo, dataMarcada });
    return { id, pessoa_id, titulo, dataMarcada };
  },
};
