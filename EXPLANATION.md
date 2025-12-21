# Подробное объяснение изменений

## 📁 Файл 1: `src/app/ui/AppLoader.tsx` (НОВЫЙ)

### Что это такое?

Компонент загрузки, который показывается во время инициализации приложения.

### Подробный разбор кода:

#### 1. Импорты (строки 1-3)

```typescript
import { motion, AnimatePresence } from 'motion/react'
import { useState, useEffect } from 'react'
import { Popcorn } from 'lucide-react'
```

- `motion` и `AnimatePresence` - из библиотеки Framer Motion для анимаций
- `useState`, `useEffect` - стандартные React хуки
- `Popcorn` - иконка из библиотеки lucide-react

#### 2. Логика задержки рендеринга (строки 10-22)

```typescript
const [shouldRender, setShouldRender] = useState(isLoading)

useEffect(() => {
  if (isLoading) {
    setShouldRender(true)
  } else {
    // Задержка перед началом анимации исчезновения
    const timer = setTimeout(() => {
      setShouldRender(false)
    }, 300)
    return () => clearTimeout(timer)
  }
}, [isLoading])
```

**Зачем это нужно?**

- Когда `isLoading` становится `false`, мы не сразу скрываем loader
- Мы даём 300ms задержку, чтобы анимация исчезновения успела начаться
- Без этой задержки компонент исчезнет мгновенно, не показав плавную анимацию

**Как это работает:**

1. `shouldRender` - локальное состояние, контролирующее, нужно ли рендерить loader
2. Когда `isLoading = true` → `shouldRender = true` (показываем loader)
3. Когда `isLoading = false` → ждём 300ms → `shouldRender = false` (плавно скрываем)

#### 3. AnimatePresence (строки 25-26)

```typescript
<AnimatePresence mode="wait">
  {shouldRender && (...)}
</AnimatePresence>
```

**Что это?**

- `AnimatePresence` - специальный компонент из Framer Motion
- Он позволяет анимировать компоненты при их удалении из DOM
- `mode="wait"` - ждёт завершения exit-анимации перед показом следующего компонента

**Зачем нужен?**
Без него при удалении компонента из DOM анимация исчезновения не сработает.

#### 4. Основной контейнер (строки 27-33)

```typescript
<motion.div
  className="fixed inset-0 z-50 flex items-center justify-center bg-background"
  initial={{ opacity: 1 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.5, ease: 'easeInOut' }}
>
```

**Разбор:**

- `motion.div` - анимированный div из Framer Motion
- `fixed inset-0` - позиционирование на весь экран (fixed + top/right/bottom/left = 0)
- `z-50` - высокий z-index, чтобы loader был поверх всего контента
- `initial={{ opacity: 1 }}` - начальное состояние (полностью видим)
- `animate={{ opacity: 1 }}` - состояние при показе (полностью видим)
- `exit={{ opacity: 0 }}` - состояние при исчезновении (невидим)
- `transition={{ duration: 0.5 }}` - длительность анимации 0.5 секунды

#### 5. Анимация попкорна (строки 36-48)

```typescript
<motion.div
  animate={{
    scale: [1, 1.2, 1],
    rotate: [0, 10, -10, 0],
  }}
  transition={{
    duration: 1.5,
    repeat: Infinity,
    ease: 'easeInOut',
  }}
>
  <Popcorn className="w-20 h-20 text-primary" />
</motion.div>
```

**Что происходит:**

- `scale: [1, 1.2, 1]` - масштаб меняется: нормальный → увеличенный → нормальный
- `rotate: [0, 10, -10, 0]` - поворот: 0° → 10° → -10° → 0°
- `repeat: Infinity` - анимация повторяется бесконечно
- `duration: 1.5` - полный цикл длится 1.5 секунды

**Результат:** Иконка попкорна "пульсирует" и слегка качается.

#### 6. Анимация текста (строки 51-68)

```typescript
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2 }}
>
  <motion.span
    animate={{ opacity: [0.5, 1, 0.5] }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
    }}
  >
    Загрузка
  </motion.span>
</motion.div>
```

**Две анимации:**

1. Контейнер: появляется снизу (`y: 10 → 0`) с задержкой 0.2s
2. Текст: пульсирует (`opacity: 0.5 → 1 → 0.5`) бесконечно

#### 7. Анимация точек (строки 70-88)

```typescript
{
  ;[0, 1, 2].map((index) => (
    <motion.div
      key={index}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1,
        repeat: Infinity,
        delay: index * 0.2, // ← Ключевой момент!
      }}
    />
  ))
}
```

**Важный момент - `delay: index * 0.2`:**

- Первая точка (index=0): delay = 0s
- Вторая точка (index=1): delay = 0.2s
- Третья точка (index=2): delay = 0.4s

**Результат:** Точки анимируются по очереди, создавая эффект "волны".

#### 8. Прогресс бар (строки 90-102)

```typescript
<motion.div
  initial={{ width: '0%' }}
  animate={{ width: '100%' }}
  transition={{
    duration: isLoading ? 2 : 0.3,
    repeat: isLoading ? Infinity : 0,
  }}
/>
```

**Логика:**

- Пока `isLoading = true`: полоса заполняется за 2 секунды и повторяется бесконечно
- Когда `isLoading = false`: полоса быстро заполняется (0.3s) и останавливается

---

## 📁 Файл 2: `src/app/ui/index.ts` (НОВЫЙ)

```typescript
export { AppLoader } from './AppLoader'
```

**Что это?**

- Barrel-файл (index.ts) - стандартная практика в FSD
- Позволяет импортировать: `import { AppLoader } from '@app/ui'`
- Вместо: `import { AppLoader } from '@app/ui/AppLoader'`

**Почему это удобно?**
Когда в папке много файлов, можно сделать один импорт вместо множества.

---

## 📁 Файл 3: `src/App.tsx` (ИЗМЕНЁН)

### Было:

```typescript
if (isLoading) {
  return <div className="">Loading...</div>
}
return <RouterProvider router={router} />
```

### Стало:

```typescript
return (
  <>
    <AppLoader isLoading={isLoading} />
    {!isLoading && <RouterProvider router={router} />}
  </>
)
```

### Что изменилось?

**Ключевое отличие:**

1. **Было:** При загрузке показывался только loader, приложение не рендерилось
2. **Стало:** Loader всегда в DOM, но показывается условно через `isLoading`

**Почему так лучше?**

- `AnimatePresence` нужен компонент в DOM для exit-анимации
- Если мы используем `return <AppLoader />`, компонент полностью заменяется
- А с `{!isLoading && <RouterProvider />}` оба компонента могут быть в DOM одновременно

**Как это работает:**

```typescript
<>
  <AppLoader isLoading={isLoading} />{' '}
  {/* Всегда рендерится, но скрывается анимацией */}
  {!isLoading && <RouterProvider />} {/* Рендерится только когда загрузка завершена */}
</>
```

---

## 📁 Файл 4: `src/entities/user/model/hooks/useInitializeAuth.ts` (ИЗМЕНЁН)

### Что убрали:

```typescript
useEffect(() => {
  const timeout = setTimeout(() => {
    // Пусто
  }, 4000)
  return () => clearTimeout(timeout)
}, [isLoading])
```

**Зачем убрали?**
Это был пустой useEffect, который ничего не делал. Вероятно, остался от тестирования.

### Что осталось важного:

```typescript
const isLoading = useMemo(
  () => isAuthLoading || isUserDataLoading,
  [isAuthLoading, isUserDataLoading]
)
```

**Что делает `useMemo`?**

- Мемоизирует значение - пересчитывает только если изменились зависимости
- `isAuthLoading || isUserDataLoading` - загрузка идёт, если загружается хотя бы один запрос
- `[isAuthLoading, isUserDataLoading]` - зависимости

**Почему `useMemo`, а не просто переменная?**
Технически можно и без него, но это оптимизация - React не будет пересчитывать значение на каждом рендере, только при изменении зависимостей.

---

## 📁 Файл 5: `index.html` (ИЗМЕНЁН)

### Что добавили:

Inline script в `<head>` перед загрузкой React.

### Зачем это нужно?

**Проблема:** При загрузке страницы происходит "скачок цветов":

1. HTML загружается → страница светлая (по умолчанию)
2. React загружается → выполняется `useTheme` → применяется тёмная тема
3. Происходит видимый скачок!

**Решение:** Применить тему ДО загрузки React через обычный JavaScript.

### Разбор скрипта:

#### 1. IIFE (Immediately Invoked Function Expression)

```javascript
;(function () {
  // код
})()
```

- `;` в начале - защита от предыдущего кода без точки с запятой
- Функция выполняется сразу после определения
- Изолирует переменные (не загрязняет глобальную область)

#### 2. Чтение из localStorage

```javascript
function getItem(key) {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return null
    try {
      return JSON.parse(item) // Пытаемся распарсить JSON
    } catch {
      return item // Если не JSON, возвращаем как есть
    }
  } catch {
    return null // Если localStorage недоступен
  }
}
```

**Почему два try-catch?**

- Внешний: на случай если localStorage вообще недоступен (приватный режим)
- Внутренний: на случай если значение не JSON (старый формат сохранения)

#### 3. Логика определения темы

```javascript
const savedTheme = getItem(THEME_STORAGE_KEY)
let theme = 'light'

if (savedTheme === 'dark' || savedTheme === 'light') {
  theme = savedTheme // Используем сохранённую
} else if (
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches
) {
  theme = 'dark' // Используем системную
}
```

**Порядок приоритета:**

1. Сохранённая тема из localStorage (самый высокий приоритет)
2. Системная тема (prefers-color-scheme)
3. Светлая по умолчанию

#### 4. Применение темы

```javascript
if (theme === 'dark') {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}
```

**Что происходит:**

- `document.documentElement` - это элемент `<html>`
- Добавляем/удаляем класс `dark` который используется Tailwind CSS
- Это происходит ДО загрузки React, поэтому скачка нет!

---

## 📁 Файл 6: `src/features/theme-switcher/lib/hooks/useTheme.ts` (ИЗМЕНЁН)

### Что добавили:

#### 1. `useMemo` для initialTheme

```typescript
const initialTheme = useMemo(() => getInitialTheme(), [])
```

- Вычисляем начальную тему только один раз при монтировании
- Пустой массив зависимостей `[]` означает "выполнить только один раз"

#### 2. `useLayoutEffect` для синхронного применения

```typescript
useLayoutEffect(() => {
  document.documentElement.classList.toggle('dark', initialTheme === 'dark')
}, [initialTheme])
```

**Ключевая разница: `useLayoutEffect` vs `useEffect`**

| `useEffect`                      | `useLayoutEffect`               |
| -------------------------------- | ------------------------------- |
| Выполняется **после** рендера    | Выполняется **до** рендера      |
| Асинхронный                      | Синхронный                      |
| Может вызывать визуальные скачки | Предотвращает визуальные скачки |

**Зачем это нужно?**

- Inline script в HTML - это основная защита
- `useLayoutEffect` - это подстраховка на случай, если скрипт не сработал
- Применяет тему синхронно до того, как браузер отрисует страницу

**Что делает `classList.toggle`?**

```typescript
classList.toggle('dark', initialTheme === 'dark')
// Эквивалентно:
if (initialTheme === 'dark') {
  classList.add('dark')
} else {
  classList.remove('dark')
}
```

#### 3. Обычный `useEffect` для изменений темы

```typescript
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  setItem<Theme>(THEME_STORAGE_KEY, theme)
}, [theme])
```

**Когда срабатывает:**

- При изменении темы пользователем (через кнопку переключения)
- Обновляет DOM и сохраняет в localStorage

**Почему здесь `useEffect`, а не `useLayoutEffect`?**

- Здесь не критично, когда именно применится (пользователь уже взаимодействует)
- `useLayoutEffect` используется только для первоначального применения

---

## 📁 Файл 7: `src/features/theme-switcher/lib/applyTheme.ts` (НОВЫЙ, но не используется)

Это вспомогательная функция, которая дублирует логику из inline script.

**Зачем создана?**

- Может использоваться в других местах кода
- Пока не используется, но может пригодиться для тестирования или других сценариев

---

## 🎯 Итоговая логика работы

### Последовательность загрузки:

1. **HTML загружается** → inline script выполняется → тема применяется к `<html>`
2. **React загружается** → `useTheme` вызывается → `useLayoutEffect` применяет тему (на всякий случай)
3. **App рендерится** → `AppLoader` показывается с правильной темой (скачка нет!)
4. **Загрузка завершается** → `AppLoader` плавно исчезает → показывается приложение

### Почему нет скачка?

1. Inline script применяет тему **до** любого рендера
2. `useLayoutEffect` применяет тему **до** рендера React
3. Оба работают синхронно, без задержек

---

## 🧠 Ключевые концепции

### 1. AnimatePresence

Позволяет анимировать компоненты при их удалении из DOM.

### 2. useLayoutEffect vs useEffect

- `useLayoutEffect` - синхронный, до рендера (для критичных визуальных изменений)
- `useEffect` - асинхронный, после рендера (для большинства случаев)

### 3. FOUC (Flash of Unstyled Content)

Мерцание неправильного контента перед применением стилей. Решается применением критичных стилей ДО загрузки JS.

### 4. IIFE (Immediately Invoked Function Expression)

Функция, которая выполняется сразу после определения. Изолирует переменные.

### 5. Framer Motion - Keyframes (массивы значений)

```typescript
scale: [1, 1.2, 1] // Переход: 1 → 1.2 → 1
```

Позволяет создавать сложные анимации с несколькими ключевыми кадрами.

### 6. Задержки в анимациях (delay)

```typescript
delay: index * 0.2 // Каждый элемент с задержкой относительно предыдущего
```

Создаёт эффект последовательности (например, волна точек).

---

## 💡 Чему можно научиться

1. **Framer Motion:** Анимации через компоненты, ключевые кадры, задержки
2. **Оптимизация UX:** Предотвращение визуальных артефактов при загрузке
3. **React хуки:** Когда использовать `useEffect`, `useLayoutEffect`, `useMemo`
4. **Время выполнения:** Понимание порядка выполнения кода (HTML → JS → React)
5. **DOM манипуляции:** Работа с `document.documentElement` и `classList`
6. **localStorage:** Чтение и парсинг данных с обработкой ошибок

---

## 📚 Полезные ссылки для дальнейшего изучения

- [Framer Motion документация](https://www.framer.com/motion/)
- [React useLayoutEffect](https://react.dev/reference/react/useLayoutEffect)
- [FOUC объяснение](https://en.wikipedia.org/wiki/Flash_of_unstyled_content)
- [IIFE паттерн](https://developer.mozilla.org/en-US/docs/Glossary/IIFE)
