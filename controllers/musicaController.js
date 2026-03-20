const musicaModel = require('../models/musicaModels');

exports.getMusicas = async (req, res) => {
    try {
        const musicas = await musicaModel.findAll()
        res.json(musicas);
    } catch (error) {
        console.log(`Erro ao buscar a música:`, error);
        res.status(500).json({ error: 'Erro interno ao buscar a música' });
    }
};

exports.createMusica = async (req, res) => {
    const {nome, cantor, lancamento, link} =req.body;
    
    if(!nome || !cantor || !lancamento || !link){
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
        const newMusica = await musicaModel.create(nome, cantor, lancamento, link);
        res.status(201).json(newMusica);
    }catch(error){
        console.log(`Erro ao criar a música:`, error);
        res.status(500).json({ error: 'Erro interno ao criar a música' });
    }
};

exports.updateMusica = async (req, res) => {
    const id = req.params.id;
    const {nome, cantor, lancamento, link} = req.body;

    if(!nome || !cantor || !lancamento || !link){
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
       const udateMusica = await musicaModel.update( id,nome, cantor, lancamento, link);
        
        if(!udateMusica){
            return res.status(404).json({ error: 'Música não encontrada' });
        }

        res.json(udateMusica);
    }catch (error){
        console.log(`Erro ao atualizar a música:`, error);
        res.status(500).json({ error: 'Erro interno ao atualizar a música' });
    }
};

exports.deleteMusica = async (req, res) => {
    const {id} = req.params;

    try{
        const deleteMusica = await musicaModel.delete(id);

        if(!deleteMusica){
            return res.status(404).json({ error: 'Música não encontrada' });
        }

        res.json({message: 'Usuário deletado com sucesso', user: deleteMusica});
    }catch (error){
        console.log('Erro ao deletar a música:', error);
        res.status(500).json({ error: 'Erro interno ao deletar a música' });
    }
};