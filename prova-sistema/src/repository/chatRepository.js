import { conection } from './conection.js';


export async function inserirMensagem(usuarioId, salaId, mensagem) {
    const comando =  `
    insert into chat
    values (?,?,?, NOW()) `

    const [registros] = await conection.query(comando, [usuarioId, salaId, mensagem]);
    return registros.insertId;
}


export async function listarMensagensPorSala(salaId) {
        const comando =  `
        
        select mensagem from chat
        where sala_id = ?`

    const [registros] = await conection.query(comando, [salaId]);
    return registros;
}