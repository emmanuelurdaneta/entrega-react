import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { getAuthInstance, getDb } from '../../firebase/config.js'

export const crud = (name) => ({
  async list(filter = {}) {
    const ref = collection(getDb(), name)
    const constraints = Object.entries(filter).map(([campo, valor]) => where(campo, '==', valor))
    const snap = await getDocs(constraints.length ? query(ref, ...constraints) : ref)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  },
  async create(data) {
    await addDoc(collection(getDb(), name), data)
  },
  update: (id, data) => updateDoc(doc(getDb(), name, id), data),
  remove: (id) => deleteDoc(doc(getDb(), name, id)),
})

export const auth = {
  onChange: (cb) => onAuthStateChanged(getAuthInstance(), cb),
  login: (email, pass) => signInWithEmailAndPassword(getAuthInstance(), email, pass),
  register: (email, pass) => createUserWithEmailAndPassword(getAuthInstance(), email, pass),
  logout: () => signOut(getAuthInstance()),
}
