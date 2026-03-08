import { db } from '../config/firebase';

const COLLECTION = 'unidades';

export async function listarUnidades() {
  try {
    const snap = await db.collection(COLLECTION).get();
    const unidades = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return unidades.sort((a, b) => (a.nome || '').localeCompare(b.nome || ''));
  } catch (e) {
    throw new Error('Não foi possível carregar as unidades.');
  }
}

export async function buscarUnidadePorId(id) {
  if (!id) throw new Error('Unidade inválida.');

  try {
    const doc = await db.collection(COLLECTION).doc(id).get();
    if (!doc.exists) throw new Error('Unidade não encontrada.');
    return { id: doc.id, ...doc.data() };
  } catch (e) {
    throw new Error(e.message || 'Não foi possível carregar a unidade.');
  }
}