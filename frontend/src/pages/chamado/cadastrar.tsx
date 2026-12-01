import { useState, type FormEvent } from 'react';
import { cadastrar } from '../../api';
export default function Cadastrar() {
  const [descricao, setDescricao] = useState('');
  const [mensagem, setMensagem] = useState('');
  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try { await cadastrar(descricao); setDescricao(''); setMensagem('Chamado cadastrado.'); }
    catch (e) { setMensagem((e as Error).message); }
  }
  return <section><h2>Cadastrar chamado</h2><form onSubmit={enviar}>
    <label htmlFor="descricao">Descrição</label><textarea id="descricao" value={descricao} onChange={e => setDescricao(e.target.value)} />
    <button type="submit">Cadastrar</button></form><p>{mensagem}</p></section>;
}
