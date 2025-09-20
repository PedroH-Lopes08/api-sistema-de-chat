import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as repo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/sala', autenticador, async (req, resp) => {
    let registros = req.body

    let id = await repo.inserirSala(registros.nome, registros.usuarioId)

    resp.send({NovoID: id})

});

endpoints.get('/sala/listar/:Id', autenticador, async(req, resp) => {
    let id = req.params.Id

    let registros = await repo.buscarSalaPorId(id)

    resp.send(registros)
})


export default endpoints;