import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../config/firebase';

const COLLECTION_NAME = 'avaliacoes';

function timestampParaMillis(valor) {
  if (valor?.toMillis) {
    return valor.toMillis();
  }

  if (valor?.toDate) {
    return valor.toDate().getTime();
  }

  if (valor instanceof Date) {
    return valor.getTime();
  }

  return 0;
}

export async function listarAvaliacoesPorUnidade(unidadeId) {
  if (!unidadeId) {
    throw new Error('Unidade inválida.');
  }

  try {
    const consulta = query(
      collection(db, COLLECTION_NAME),
      where('unidadeId', '==', unidadeId)
    );

    const snapshot = await getDocs(consulta);

    const avaliacoes = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    return avaliacoes.sort(
      (a, b) => timestampParaMillis(b.criadoEm) - timestampParaMillis(a.criadoEm)
    );
  } catch (error) {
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
  if (!unidadeId) {
    throw new Error('Unidade inválida.');
  }

  if (!nota || nota < 1 || nota > 5) {
    throw new Error('Selecione uma nota entre 1 e 5.');
  }

  if (!comentario?.trim()) {
    throw new Error('Escreva um comentário.');
  }

  try {
    await addDoc(collection(db, COLLECTION_NAME), {
      unidadeId,
      nota: Number(nota),
      comentario: comentario.trim(),
      usuarioId: usuarioId || '',
      usuarioNome: usuarioNome || '',
      usuarioEmail: usuarioEmail || '',
      criadoEm: serverTimestamp(),
    });
  } catch (error) {
    throw new Error('Não foi possível enviar a avaliação.');
  }
}