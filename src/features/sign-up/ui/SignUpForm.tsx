import { useState } from 'react'
import { useSignUp } from '../model/useSignUp'
import { Input, Button } from '@shared/components'

export function SignUpForm() {
  const { mutate: signUpMutation } = useSignUp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    signUpMutation({ email, password })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit">Sign Up</Button>
    </form>
  )
}
