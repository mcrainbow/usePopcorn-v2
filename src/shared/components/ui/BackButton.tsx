import { ArrowLeftIcon } from 'lucide-react'
import { cn } from '../../lib'
import { useNavigate } from 'react-router-dom'

export function BackButton({ className }: { className: string }) {
  const navigate = useNavigate()
  return (
    <button
      className={cn(
        'cursor-pointer flex items-center gap-1 rounded-md px-2 py-1 hover:text-primary' +
          className
      )}
      onClick={() => navigate(-1)}
    >
      <ArrowLeftIcon className="size-4" />
      <span>Вернуться</span>
    </button>
  )
}
