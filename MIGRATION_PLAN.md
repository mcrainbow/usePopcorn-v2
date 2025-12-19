# План миграции проекта usePopcorn с Firebase на Supabase

## Обзор миграции

Проект использует следующие сервисы Firebase:
- **Firebase Authentication** - авторизация пользователей
- **Firestore** - база данных (пользователи, избранные фильмы, рейтинги)
- **Firebase Storage** - импортируется, но не используется

## Подготовительный этап

### Шаг 1: Создание проекта Supabase
- [ ] Зарегистрироваться на [supabase.com](https://supabase.com)
- [ ] Создать новый проект
- [ ] Сохранить следующие данные из настроек проекта:
  - Project URL
  - Anon/Public Key
  - Service Role Key (для серверных операций, если понадобится)
- [ ] Добавить переменные окружения в `.env` файл:
  ```
  VITE_SUPABASE_URL=your-project-url
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```

### Шаг 2: Установка зависимостей
- [ ] Установить Supabase клиент:
  ```bash
  npm install @supabase/supabase-js
  ```
- [ ] (Опционально) Установить типы для TypeScript:
  ```bash
  npm install --save-dev @supabase/supabase-js
  ```

### Шаг 3: Анализ текущей структуры данных
- [ ] Экспортировать данные из Firestore (если нужно сохранить существующие данные)
- [ ] Задокументировать текущую структуру коллекций:
  - `users/{uid}` - информация о пользователе
  - `users/{uid}/favouriteMovies/{movieId}` - избранные фильмы
  - `users/{uid}/userMovieRaitings/{movieId}` - рейтинги фильмов

## Этап 1: Настройка базы данных Supabase

### Шаг 4: Создание схемы базы данных
- [ ] Открыть SQL Editor в Supabase Dashboard
- [ ] Создать таблицу `users`:
  ```sql
  CREATE TABLE users (
    uid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    display_name TEXT,
    photo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );
  ```
- [ ] Создать таблицу `favourite_movies`:
  ```sql
  CREATE TABLE favourite_movies (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(uid) ON DELETE CASCADE,
    movie_id INTEGER NOT NULL,
    movie_name TEXT NOT NULL,
    movie_year INTEGER,
    movie_poster TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, movie_id)
  );
  ```
- [ ] Создать таблицу `user_movie_ratings`:
  ```sql
  CREATE TABLE user_movie_ratings (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(uid) ON DELETE CASCADE,
    movie_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, movie_id)
  );
  ```

### Шаг 5: Настройка Row Level Security (RLS)
- [ ] Включить RLS для всех таблиц:
  ```sql
  ALTER TABLE users ENABLE ROW LEVEL SECURITY;
  ALTER TABLE favourite_movies ENABLE ROW LEVEL SECURITY;
  ALTER TABLE user_movie_ratings ENABLE ROW LEVEL SECURITY;
  ```
- [ ] Создать политики для таблицы `users`:
  ```sql
  -- Пользователи могут читать свои данные
  CREATE POLICY "Users can read own data"
    ON users FOR SELECT
    USING (auth.uid() = uid);
  
  -- Пользователи могут обновлять свои данные
  CREATE POLICY "Users can update own data"
    ON users FOR UPDATE
    USING (auth.uid() = uid);
  
  -- Пользователи могут создавать свои данные
  CREATE POLICY "Users can insert own data"
    ON users FOR INSERT
    WITH CHECK (auth.uid() = uid);
  ```
- [ ] Создать политики для таблицы `favourite_movies`:
  ```sql
  -- Пользователи могут читать свои избранные фильмы
  CREATE POLICY "Users can read own favourite movies"
    ON favourite_movies FOR SELECT
    USING (auth.uid() = user_id);
  
  -- Пользователи могут добавлять свои избранные фильмы
  CREATE POLICY "Users can insert own favourite movies"
    ON favourite_movies FOR INSERT
    WITH CHECK (auth.uid() = user_id);
  
  -- Пользователи могут удалять свои избранные фильмы
  CREATE POLICY "Users can delete own favourite movies"
    ON favourite_movies FOR DELETE
    USING (auth.uid() = user_id);
  ```
- [ ] Создать политики для таблицы `user_movie_ratings`:
  ```sql
  -- Пользователи могут читать свои рейтинги
  CREATE POLICY "Users can read own ratings"
    ON user_movie_ratings FOR SELECT
    USING (auth.uid() = user_id);
  
  -- Пользователи могут создавать/обновлять свои рейтинги
  CREATE POLICY "Users can upsert own ratings"
    ON user_movie_ratings FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);
  ```

### Шаг 6: Настройка Storage (если планируется загрузка аватаров)
- [ ] Создать bucket `avatars` в Storage
- [ ] Настроить политики доступа для bucket:
  ```sql
  -- Пользователи могут загружать свои аватары
  CREATE POLICY "Users can upload own avatars"
    ON storage.objects FOR INSERT
    WITH CHECK (
      bucket_id = 'avatars' AND
      auth.uid()::text = (storage.foldername(name))[1]
    );
  
  -- Пользователи могут читать свои аватары
  CREATE POLICY "Users can read own avatars"
    ON storage.objects FOR SELECT
    USING (
      bucket_id = 'avatars' AND
      auth.uid()::text = (storage.foldername(name))[1]
    );
  ```

## Этап 2: Создание конфигурации Supabase

### Шаг 7: Создание конфигурационного файла
- [ ] Создать файл `src/shared/config/supabaseConfig.ts`:
  ```typescript
  import { createClient } from '@supabase/supabase-js'
  
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables')
  }
  
  export const supabase = createClient(supabaseUrl, supabaseAnonKey)
  ```
- [ ] Обновить `src/shared/config/index.ts` для экспорта Supabase клиента

## Этап 3: Миграция Authentication

### Шаг 8: Замена Firebase Auth на Supabase Auth
- [ ] Обновить `src/entities/user/api/initializeAuth.ts`:
  - Заменить `onAuthStateChanged` на `supabase.auth.onAuthStateChange()`
  - Адаптировать формат ответа под Supabase User
- [ ] Обновить `src/features/log-in/api/logInResponse.ts`:
  - Заменить `signInWithEmailAndPassword` на `supabase.auth.signInWithPassword()`
- [ ] Обновить `src/features/sign-up/api/SignUpResponse.ts`:
  - Заменить `createUserWithEmailAndPassword` на `supabase.auth.signUp()`
- [ ] Обновить `src/features/log-out/api/logOutResponse.ts`:
  - Заменить `signOut` на `supabase.auth.signOut()`

### Шаг 9: Обновление типов пользователя
- [ ] Обновить `src/entities/user/model/types.ts`:
  - Адаптировать типы под структуру Supabase User
  - Убедиться, что `uid` соответствует `id` из Supabase

## Этап 4: Миграция Firestore на PostgreSQL

### Шаг 10: Миграция операций с пользователями
- [ ] Обновить `src/entities/user/api/createUser.ts`:
  - Заменить `setDoc` на `supabase.from('users').insert()`
  - Использовать `auth.uid()` для получения ID пользователя
- [ ] Обновить `src/entities/user/api/getUserInformation.ts`:
  - Заменить `getDoc` на `supabase.from('users').select().eq('uid', uid).single()`
- [ ] Обновить `src/entities/user/api/changeUserName.ts`:
  - Заменить `updateDoc` на `supabase.from('users').update().eq('uid', uid)`

### Шаг 11: Миграция операций с избранными фильмами
- [ ] Обновить `src/entities/movies/api/fetchUserFavouriteMovies.ts`:
  - Заменить `getDocs(collection(...))` на `supabase.from('favourite_movies').select().eq('user_id', userId)`
  - Адаптировать маппинг данных под новую структуру
- [ ] Обновить `src/entities/movies/api/setUserFavouriteMovies.ts`:
  - Заменить `setDoc` на `supabase.from('favourite_movies').upsert()`
  - Заменить `deleteDoc` на `supabase.from('favourite_movies').delete().eq('user_id', userId).eq('movie_id', movieId)`

### Шаг 12: Миграция операций с рейтингами
- [ ] Обновить `src/features/movie-raiting/api/getUserMovieRaiting.ts`:
  - Заменить `getDoc` на `supabase.from('user_movie_ratings').select().eq('user_id', uid).eq('movie_id', movieId).single()`
- [ ] Обновить `src/features/movie-raiting/api/setUserMovieRaiting.ts`:
  - Заменить `setDoc` на `supabase.from('user_movie_ratings').upsert()`

## Этап 5: Обновление хуков и компонентов

### Шаг 13: Обновление хуков
- [ ] Проверить и обновить все хуки, использующие Firebase API:
  - `src/entities/user/model/hooks/useInitializeAuth.ts`
  - `src/entities/user/model/hooks/useGetCurrentUserInformation.ts`
  - `src/entities/user/model/hooks/useChangeUserName.ts`
  - `src/entities/movies/model/hooks/useFetchMoviesByName.ts`
  - `src/entities/movies/model/hooks/useFetchMovieById.ts`
  - `src/features/favourite-movie/model/useAddMovieToFavourite.ts`
  - `src/features/favourite-movie/model/useRemoveMovieFromFavourite.ts`
  - `src/features/movie-raiting/model/useGetUSerMovieRaiting.ts`
  - `src/features/movie-raiting/model/useSetUserMovieRaiting.ts`

### Шаг 14: Обновление Redux слайса
- [ ] Проверить `src/entities/user/model/userSlice.ts`:
  - Убедиться, что структура состояния совместима с Supabase данными
  - Обновить типы, если необходимо

## Этап 6: Очистка и удаление Firebase

### Шаг 15: Удаление Firebase зависимостей
- [ ] Удалить импорты Firebase из всех файлов
- [ ] Удалить файл `src/shared/config/firebaseConfig.ts`
- [ ] Обновить `src/shared/config/index.ts` (удалить экспорты Firebase)
- [ ] Удалить Firebase из `package.json`:
  ```bash
  npm uninstall firebase
  ```
- [ ] Удалить переменные окружения Firebase из `.env`:
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`

## Этап 7: Тестирование

### Шаг 16: Функциональное тестирование
- [ ] Протестировать регистрацию нового пользователя
- [ ] Протестировать вход в систему
- [ ] Протестировать выход из системы
- [ ] Протестировать получение информации о пользователе
- [ ] Протестировать изменение имени пользователя
- [ ] Протестировать добавление фильма в избранное
- [ ] Протестировать удаление фильма из избранного
- [ ] Протестировать получение списка избранных фильмов
- [ ] Протестировать установку рейтинга фильма
- [ ] Протестировать получение рейтинга фильма

### Шаг 17: Тестирование безопасности
- [ ] Убедиться, что пользователи не могут читать данные других пользователей
- [ ] Убедиться, что пользователи не могут изменять данные других пользователей
- [ ] Проверить работу RLS политик

### Шаг 18: Тестирование производительности
- [ ] Проверить скорость загрузки данных
- [ ] Проверить работу с большими объемами данных
- [ ] Оптимизировать запросы, если необходимо

## Этап 8: Миграция данных (если нужно)

### Шаг 19: Экспорт данных из Firebase
- [ ] Экспортировать данные из Firestore (если есть production данные)
- [ ] Сохранить резервную копию данных

### Шаг 20: Импорт данных в Supabase
- [ ] Создать скрипт миграции данных
- [ ] Преобразовать структуру данных под новую схему
- [ ] Импортировать данные в Supabase через SQL или API
- [ ] Проверить корректность импортированных данных

## Этап 9: Документация и финализация

### Шаг 21: Обновление документации
- [ ] Обновить README.md с информацией о Supabase
- [ ] Обновить инструкции по настройке окружения
- [ ] Задокументировать новую структуру базы данных
- [ ] Обновить комментарии в коде, если необходимо

### Шаг 22: Финальная проверка
- [ ] Проверить, что все импорты Firebase удалены
- [ ] Проверить, что все тесты проходят
- [ ] Проверить, что нет ошибок линтера
- [ ] Проверить, что приложение запускается без ошибок
- [ ] Проверить работу в production режиме

## Дополнительные рекомендации

### Оптимизация запросов
- Использовать индексы для часто запрашиваемых полей:
  ```sql
  CREATE INDEX idx_favourite_movies_user_id ON favourite_movies(user_id);
  CREATE INDEX idx_favourite_movies_movie_id ON favourite_movies(movie_id);
  CREATE INDEX idx_user_movie_ratings_user_id ON user_movie_ratings(user_id);
  CREATE INDEX idx_user_movie_ratings_movie_id ON user_movie_ratings(movie_id);
  ```

### Обработка ошибок
- Убедиться, что все ошибки Supabase обрабатываются корректно
- Добавить логирование ошибок для отладки

### Мониторинг
- Настроить мониторинг использования Supabase
- Отслеживать количество запросов и использование ресурсов

## Полезные ссылки

- [Документация Supabase](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Database](https://supabase.com/docs/guides/database)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

## Примечания

- Миграцию лучше проводить поэтапно, тестируя каждый шаг
- Рекомендуется создать отдельную ветку в Git для миграции
- Сохранить резервные копии данных перед миграцией
- Рассмотреть возможность параллельной работы Firebase и Supabase на время миграции

