import { Input } from '@shared/components'

const SearchMovieInput = ({
  onValueChange,
  isOpen,
  onFocus,
}: {
  onValueChange: (value: string) => void
  isOpen: boolean
  onFocus: () => void
}) => {
  return (
    <div className="w-full">
      <Input
        placeholder="Search movie"
        className={`w-full px-4 py-3 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10  text-foreground placeholder-muted-foreground focus:outline-none focus:ring-0 focus:border-primary outline-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 hover:border-primary rounded-lg ${
          isOpen ? 'rounded-bl-none rounded-br-none' : ''
        }`}
        onChange={(e) => onValueChange(e.target.value)}
        onFocus={onFocus}
      />
    </div>
  )
}

export { SearchMovieInput }
