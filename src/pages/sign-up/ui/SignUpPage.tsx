import { SignUpForm } from '@features/sign-up'

export function SignUpPage() {
  return (
    <div className="flex justify-center items-center flex-col gap-4 pb-15 w-1/4 mx-auto">
      <h2 className="text-2xl font-bold">Регистрация</h2>
      <SignUpForm />
    </div>
  )
}
