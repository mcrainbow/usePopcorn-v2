import { useSignUp } from '../model/useSignUp'
import { Input, Button } from '@shared/components'
import { toast, ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'

import { useForm } from 'react-hook-form'

type Inputs = {
  email: string
  password: string
}

export function SignUpForm() {
  const { mutate: signUp, isPending } = useSignUp()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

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
    signUp(data)
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 w-full"
      >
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
