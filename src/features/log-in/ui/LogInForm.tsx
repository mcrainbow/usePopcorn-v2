import { Button, Input } from '@shared/components'
import { useLogIn } from '../model/useLogIn'
import { useState } from 'react'

export function LogInForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const { mutate: logIn, isPending, error, data } = useLogIn()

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
    <form onSubmit={handleSubmit}>
      <Input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <Input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Logging in...' : 'Log In'}
      </Button>
      {error && <p>{error.message}</p>}
    </form>
  )
}
