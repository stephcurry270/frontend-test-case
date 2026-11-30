import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useAppDispatch } from '../store/hooks'
import { fetchUser } from '../features/user/userSlice'

import {
  selectUser,
  selectUserStatus,
  selectUserError
} from '../features/user/userSelectors'

function Header() {
  const dispatch = useAppDispatch()
  const user = useSelector(selectUser)
  const status = useSelector(selectUserStatus)
  const error = useSelector(selectUserError)

  useEffect(() => {
    dispatch(fetchUser())
  }, [dispatch])

  return (
    <header className="header">
      <h1>🛒 Интернет-магазин</h1>

      <div className="user-info">
        {(status === 'idle' || status === 'loading') && (
          <span>Загрузка...</span>
        )}

        {status === 'succeeded' && user && (
          <span>Привет, {user.name}!</span>
        )}

        {status === 'failed' && (
          <>
            <span role="alert">
              {error || 'Ошибка загрузки пользователя'}
            </span>

            <button onClick={() => dispatch(fetchUser())}>
              Повторить
            </button>
          </>
        )}
      </div>
    </header>
  )
}

export default Header