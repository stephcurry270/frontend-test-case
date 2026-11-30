import { useDispatch } from 'react-redux'

/**
 * @returns {typeof import('./store').store.dispatch}
 */
export function useAppDispatch() {
  return useDispatch()
}