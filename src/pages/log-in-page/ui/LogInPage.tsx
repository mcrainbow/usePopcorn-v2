import { LogInForm } from '@features/log-in'

export function LogInPageComponent() {
  return (
    <div className="flex justify-center items-center flex-col gap-4 pb-15 w-1/4 mx-auto">
      <h1 className="text-2xl font-bold">Вход в аккаунт</h1>
      <LogInForm />
    </div>
  )
}
