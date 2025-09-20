import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as repo from '../repository/salaPermissaoRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();



endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
    let permissao = req.body

    let id = await repo.inserirPermissao(permissao.salaId, permissao.usuarioId, permissao.aprovado)
    
    resp.send({NovoId: id})
});


endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {
    let sala = req.params.sala
    let usuario = req.params.usuario

    let id = await repo.aprovarPermissao(sala, usuario)

    resp.send({IdAtualizado: id})
  
});


endpoints.post('/sala/verificar/:id', autenticador, async (req, resp) => {
    let id = req.params.id

    let registro = await repo.verificarPermissaoSala(id)

    resp.send(registro)
  
});


export default endpoints;