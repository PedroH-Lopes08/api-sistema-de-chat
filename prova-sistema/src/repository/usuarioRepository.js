import { conection } from "./conection.js";


export async function validarCredenciais(email, senha) {
  const comando = `
    SELECT id,
           nome,
           email
      FROM usuario
     WHERE email = ?
       and senha = MD5(?)
  `;

  const [registros] = await conection.query(comando, [email, senha]);
  return registros[0];
}


export async function criarConta(novoLogin) {
  const comando = `
    INSERT INTO usuario (nome, email, senha)
               VALUES (?, ?, MD5(?));
  `;

  const [info] = await conection.query(comando, [
    novoLogin.nome,
    novoLogin.email,
    novoLogin.senha
  ]);
  return info.insertId;
}