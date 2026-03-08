import { auth } from '../config/firebase';

function traduzirErro(error) {
  const codigo = error?.code || '';
  switch (codigo) {
    case 'auth/email-already-in-use':
      return 'Este e-mail já está em uso.';
    case 'auth/invalid-email':
      return 'E-mail inválido.';
    case 'auth/weak-password':
      return 'A senha deve ter pelo menos 6 caracteres.';
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-mail ou senha incorretos.';
    case 'auth/network-request-failed':
      return 'Falha de conexão. Verifique sua internet.';
    default:
      return 'Não foi possível concluir a operação.';
  }
}

export async function cadastrarUsuario({ nome, email, senha }) {
  try {
    const cred = await auth.createUserWithEmailAndPassword(email, senha);

    if (nome?.trim()) {
      await cred.user.updateProfile({ displayName: nome.trim() });
    }

    return cred.user;
  } catch (e) {
    throw new Error(traduzirErro(e));
  }
}

export async function entrar(email, senha) {
  try {
    const cred = await auth.signInWithEmailAndPassword(email, senha);
    return cred.user;
  } catch (e) {
    throw new Error(traduzirErro(e));
  }
}

export async function sair() {
  await auth.signOut();
}

export function observarAuth(callback) {
  return auth.onAuthStateChanged(callback);
}

export function getUsuarioAtual() {
  return auth.currentUser;
}