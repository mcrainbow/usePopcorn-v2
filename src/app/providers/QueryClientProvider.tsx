import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@shared/api'
import type { ReactNode } from 'react'

export const AppQueryProvider = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
)
