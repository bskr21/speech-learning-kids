import { useSyncExternalStore } from 'react'

const mendatar = window.matchMedia('(orientation: landscape)')
export const lanskap = () => mendatar.matches
function pantau(ubah: () => void) {
  mendatar.addEventListener('change', ubah)
  return () => mendatar.removeEventListener('change', ubah)
}
export const useLanskap = () => useSyncExternalStore(pantau, lanskap)
