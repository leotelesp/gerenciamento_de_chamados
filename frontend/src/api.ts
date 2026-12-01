export interface Chamado {
  id: number;
  descricao: string;
  criadoEm: string;
  status: string;
}

const base = 'http://localhost:5000/api/chamado';
export async function listar(rota = 'listar'): Promise<Chamado[]> {
  const resposta = await fetch(`${base}/${rota}`);
  if (resposta.status === 404 && rota === 'listar') return [];
  if (!resposta.ok) throw new Error('Não foi possível carregar os chamados.');
  return resposta.json();
}

export async function cadastrar(descricao: string) {
  const resposta = await fetch(`${base}/cadastrar`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descricao })
  });
  if (!resposta.ok) throw new Error('Não foi possível cadastrar.');
}

export async function alterar(id: number) {
  const resposta = await fetch(`${base}/alterar/${id}`, { method: 'PATCH' });
  if (!resposta.ok) throw new Error('Não foi possível alterar.');
}
