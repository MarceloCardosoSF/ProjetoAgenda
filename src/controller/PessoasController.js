const PessoasRepo = require ("../repositorios/PessoasRepo");

module.exports = {
    async index(request, response){
        const pessoas = await PessoasRepo.findAll();
        return response.json(pessoas);
    },

    async store(request, response){
        const {nome, cpf } = request.body;

        /*validação: */
        if (!nome || !cpf ){
            return response.status(400).json({ erro: "Nome e CPF são obrigatórios."})
        }
        const id = await PessoasRepo.create ({ nome, cpf });
        return response.json({ id, nome, cpf });
    },

    async delete(request, response){
        const { id } = request.params;
        await PessoasRepo.delete(id);
        return response.status(204).send();
    },
};