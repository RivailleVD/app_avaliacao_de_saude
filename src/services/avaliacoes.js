import { db, firebase } from '../config/firebase';

const COLLECTION = 'avaliacoes';

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.toDate === 'function') return ts.toDate().getTime();
  return 0;
}

export async function listarAvaliacoesPorUnidade(unidadeId) {
  if (!unidadeId) throw new Error('Unidade inválida.');

  try {
    // Pode exigir índice no Firestore caso você use orderBy + where.
    const snap = await db
      .collection(COLLECTION)
      .where('unidadeId', '==', unidadeId)
      .get();

    const avaliacoes = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    // Ordena no cliente para evitar briga com índice no começo
    return avaliacoes.sort((a, b) => toMillis(b.criadoEm) - toMillis(a.criadoEm));
  } catch (e) {
    throw new Error('Não foi possível carregar as avaliações.');
  }
}

export async function criarAvaliacao({
  unidadeId,
  nota,
  comentario,
  usuarioId,
  usuarioNome,
  usuarioEmail,
}) {
  if (!unidadeId) throw new Error('Unidade inválida.');
  if (!nota || nota < 1 || nota > 5) throw new Error('Selecione uma nota entre 1 e 5.');
  if (!comentario?.trim()) throw new Error('Escreva um comentário.');

  try {
    await db.collection(COLLECTION).add({
      unidadeId,
      nota: Number(nota),
      comentario: comentario.trim(),
      usuarioId: usuarioId || '',
      usuarioNome: usuarioNome || '',
      usuarioEmail: usuarioEmail || '',
      criadoEm: firebase.firestore.FieldValue.serverTimestamp(),
    });
  } catch (e) {
    throw new Error('Não foi possível enviar a avaliação.');
  }

}