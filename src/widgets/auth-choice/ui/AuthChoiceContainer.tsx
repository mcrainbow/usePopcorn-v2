import { Link } from 'react-router-dom'
import { Button } from '../../../shared/components/shadcn/button'

export function AuthChoiceContainer() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h1 className="text-3xl font-bold">Выберите способ авторизации</h1>
          </div>

          <Button size="lg" className="w-full rounded-lg py-6 text-lg">
            <Link to="/sign-up" className="w-full">
              Создать аккаунт
            </Link>
          </Button>

          <div className="relative flex items-center">
            <div className="grow border-t border-border" />
            <span className="px-4 text-muted-foreground">или</span>
            <div className="grow border-t border-border" />
          </div>

          <Button
            size="lg"
            className="w-full rounded-lg py-6 text-lg bg-gray-300 hover:bg-gray-200"
          >
            <Link to="/log-in" className="w-full">
              Войти в существующий аккаунт
            </Link>
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            Вернуться на{' '}
            <Link to="/" className="text-primary hover:underline">
              главную
            </Link>
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold">
            Намного лучше когда вы авторизированы
          </h2>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-lg">
                Ваши любимы фильмы в одном месте
              </h3>
              <p className="text-muted-foreground">
                Вы можете добавлять фильмы в ваши любимые и вернуться к ним
                позже.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-lg">Оценки фильмов</h3>
              <p className="text-muted-foreground">
                Вы можете оценить фильмы с помощью нашего удобного интерфейса
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-lg">
                Функция комментариев к фильмам
              </h3>
              <p className="text-muted-foreground">
                Вы можете комментировать фильмы и посмотреть комментарии других
                пользователей.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
