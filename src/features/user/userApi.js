import { mockUser } from '../../mocks/user'

export function getUser() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockUser)
    }, 500)
  })
}