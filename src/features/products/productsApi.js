import { mockProducts } from '../../mocks/products'

export function getProducts() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockProducts)
    }, 1000)
  })
}