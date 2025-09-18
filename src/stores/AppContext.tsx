import { createContext, useContext, useReducer, FC, PropsWithChildren, useEffect } from 'react'
import { User } from '../services/api/user'
import { Order } from '../services/api/order'
import { userStorage } from '../utils/storage'

interface AppState {
  user: User | null
  isLogin: boolean
  orders: Order[]
  currentLocation: {
    latitude: number
    longitude: number
    address: string
  } | null
  loading: boolean
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'UPDATE_LOCATION'; payload: AppState['currentLocation'] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOGOUT' }
  | { type: 'INIT_STATE'; payload: Partial<AppState> }

const initialState: AppState = {
  user: null,
  isLogin: false,
  orders: [],
  currentLocation: null,
  loading: false
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isLogin: !!action.payload
      }
    case 'SET_ORDERS':
      return {
        ...state,
        orders: action.payload
      }
    case 'UPDATE_LOCATION':
      return {
        ...state,
        currentLocation: action.payload
      }
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      }
    case 'LOGOUT':
      userStorage.removeSync()
      return {
        ...initialState
      }
    case 'INIT_STATE':
      return {
        ...state,
        ...action.payload
      }
    default:
      return state
  }
}

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // 初始化时从本地存储恢复用户信息
  useEffect(() => {
    const initApp = async () => {
      const user = await userStorage.get()
      if (user) {
        dispatch({ type: 'SET_USER', payload: user })
      }
    }
    initApp()
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

// 导出便捷方法
export const useUser = () => {
  const { state } = useAppContext()
  return state.user
}

export const useIsLogin = () => {
  const { state } = useAppContext()
  return state.isLogin
}

export const useOrders = () => {
  const { state } = useAppContext()
  return state.orders
}

export const useLocation = () => {
  const { state } = useAppContext()
  return state.currentLocation
}