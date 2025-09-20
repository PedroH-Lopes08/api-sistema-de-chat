import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as repo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
    let registros = req.body
    let salaId = registros.params

    let usuarioId = resgistros.usuarioId
    let mensagem = registros.mensagem
    
    let id = await repo.inserirMensagem(usuarioId, salaId, mensagem)
    resp.send({NovoID: id})
});


endpoints.get('/chat/:sala', autenticador, async (req, resp) => {
    let salaId = req.params

    let registros = await repo.listarMensagensPorSala(salaId)
    resp.send(registros)
});

export default endpoints;