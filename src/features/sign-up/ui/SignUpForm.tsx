import { useState } from 'react'
import { useSignUp } from '../model/useSignUp'
import { Input, Button } from '@shared/components'
import { ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'

export function SignUpForm() {
  const { mutate: signUp, isPending } = useSignUp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    signUp({ email, password })
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="py-5 text-xl"
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="py-5 text-xl"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="w-fit mx-auto cursor-pointer"
        >
          {isPending ? 'Регистрация...' : 'Зарегистрироваться'}
        </Button>
      </form>
      <div className="text-center">
        <p>
          Уже есть аккаунт?{' '}
          <Link
            to="/log-in"
            className="text-blue-500 cursor-pointer font-bold hover:underline"
          >
            Войти в аккаунт
          </Link>
        </p>
      </div>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}
