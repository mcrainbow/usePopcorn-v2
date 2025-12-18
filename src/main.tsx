import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { AppQueryProvider } from '@app/providers'
import { Provider } from 'react-redux'
import store from '@app/store/store'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppQueryProvider>
      <Provider store={store}>
        <App />
      </Provider>
      <ReactQueryDevtools initialIsOpen={false} />
    </AppQueryProvider>
  </StrictMode>
)
