export function createOrder(items) {
  return new Promise((resolve, reject) => {
    if (items.length === 0) {
      reject(new Error('Корзина пуста'))
      return
    }

    setTimeout(() => {
      resolve({
        success: true
      })
    }, 1000)
  })
}
