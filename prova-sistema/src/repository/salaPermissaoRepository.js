import { conection } from './conection.js';


export async function inserirPermissao(salaId, usuarioId, aprovado) {
    const comando = `
    insert into salaPermissao
    values(?,?,?)`

    const [registros] = await conection.query(comando, [salaId, usuarioId, aprovado]);
    return registros.insertId;
  
}


export async function aprovarPermissao(salaId, usuarioId) {
    const comando = `
    UPDATE salaPermissao
    SET aprovado = 1
    WHERE sala_id = ? AND usuario_id = ?`

        const [registros] = await conection.query(comando, [salaId, usuarioId ]);
    return registros.insertId;
}


export async function verificarPermissaoSala(id) {
    const comando = `
    select * from salaPermissao
    where id = ?
    `
    const [registros] = await conection.query(comando, [id]);
    return registros;  
}