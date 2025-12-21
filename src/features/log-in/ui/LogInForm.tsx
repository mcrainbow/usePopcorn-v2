import { BackButton, Button, Input } from '@shared/components'
import { useLogIn } from '../model/useLogIn'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'

export function LogInForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const { mutate: logIn, isPending, data } = useLogIn()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Валидация
    if (!formData.email || !formData.password) {
      alert('Заполни все поля')
      return
    }

    // Вызываешь mutate с параметрами
    logIn(formData)
    console.log(data)
  }

  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="py-5 text-xl"
          />
          <Input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="py-5 text-xl"
          />
          <div className="flex justify-center gap-2">
            <BackButton className="cursor-pointer w-fit" />
            <Button
              type="submit"
              disabled={isPending}
              className="cursor-pointer w-fit"
            >
              {isPending ? 'Вход...' : 'Войти'}
            </Button>
          </div>
        </form>
        <div className="text-center">
          <p>
            Нет аккаунта?{' '}
            <Link
              to="/sign-up"
              className="text-blue-500 cursor-pointer font-bold hover:underline"
            >
              Зарегистрироваться
            </Link>
          </p>
        </div>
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
