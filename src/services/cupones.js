import { crud } from './provider.js'

const cupones = crud('cupones')

export const getCupones = () => cupones.list()
export const createCupon = cupones.create
export const deleteCupon = cupones.remove
export const findCupon = async (codigo) => (await cupones.list({ codigo }))[0] ?? null
