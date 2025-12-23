import { BackButton, Button, Input } from '@shared/components'
import { useLogIn } from '../model/useLogIn'
import { toast, ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'

import { useForm } from 'react-hook-form'

type Inputs = {
  email: string
  password: string
}

export function LogInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

  const { mutate: logIn, isPending } = useLogIn()

  const onSubmit = (data: Inputs) => {
    if (errors.email) {
      toast.error('Email is required')
    }
    if (errors.password) {
      toast.error('Password is required')
    }
    if (!data.email || !data.password) {
      toast.error('Заполни все поля')
      return
    }
    logIn(data)
  }

  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            type="email"
            placeholder="Email"
            className="py-5 text-xl"
            {...register('email', { required: true })}
          />
          <Input
            type="password"
            placeholder="Password"
            className="py-5 text-xl"
            {...register('password', { required: true, minLength: 8 })}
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
