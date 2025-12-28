# FSD (Feature-Sliced Design) — Архитектура Usta.uz

## Обзор

Проект Usta.uz построен на архитектуре **Feature-Sliced Design (FSD)** с использованием **Next.js 16 (app-dir)** и **React 19**.

## Структура проекта

```
app/                    # Next.js App Router (страницы, layout)
├── page.tsx            # Главная страница
├── layout.tsx          # Корневой layout
└── globals.css         # Глобальные стили

src/                    # Основной исходный код (FSD)
├── entities/           # Бизнес-сущности (User, Master, Order, Review, Service)
├── features/           # Фичи (Auth, Search, Booking, Chat, Reviews, Payments)
├── widgets/            # Составные UI-блоки (Header, Footer, MasterCard, OrderCard)
├── shared/             # Общие утилиты, компоненты, типы
│   ├── api/            # API-клиент
│   ├── hooks/          # Custom hooks (useAsync, useUser, etc.)
│   ├── types/          # Общие TypeScript типы
│   ├── constants/      # Константы приложения
│   ├── ui/             # UI-kit (Button, Card, Input, etc.)
│   └── lib/            # Низкоуровневые утилиты
└── lib/                # Низкоуровневые библиотеки (если нужны)
```

## Слои FSD и их ответственность

### 1. `entities/` — Бизнес-сущности
Содержат типы данных, интерфейсы и некоторую базовую логику, специфичную для доменной модели.

**Примеры:**
- `entities/user/` — типы User, ClientInfo, MasterInfo
- `entities/order/` — типы Order, OrderStatus, PaymentStatus
- `entities/review/` — типы Review
- `entities/service/` — типы Service, ServiceCategory

**Структура одной сущности:**
```
entities/user/
├── index.ts              # Экспорт типов и базовых функций
├── types.ts              # TypeScript интерфейсы
└── api/                  # Адаптеры для API (опционально)
    └── userApi.ts
```

**Импорт из entities:**
```typescript
import { User, MasterInfo, ClientInfo } from '@entities/user';
import { Order, OrderStatus } from '@entities/order';
```

### 2. `features/` — Функциональные модули
Инкапсулируют полный цикл работы с определённой фичей (логика, UI, состояние).

**Примеры:**
- `features/auth/` — авторизация, регистрация, SMS-подтверждение
- `features/search/` — поиск мастеров, фильтры
- `features/booking/` — создание заказа, выбор даты/времени
- `features/chat/` — чат между клиентом и мастером
- `features/reviews/` — оставление отзывов
- `features/payments/` — интеграция платёжных шлюзов

**Структура одной фичи:**
```
features/booking/
├── index.ts
├── ui/
│   ├── BookingForm.tsx
│   └── BookingConfirm.tsx
├── model/
│   ├── types.ts
│   └── hooks.ts              # useBooking, useSlotSelection
├── api/
│   └── bookingApi.ts         # POST /orders, GET /slots
└── constants.ts              # константы фичи
```

**Импорт из features:**
```typescript
import { BookingForm } from '@features/booking/ui';
import { useBooking } from '@features/booking/model';
```

### 3. `widgets/` — Составные UI-компоненты
Собирают несколько entities и features в более крупные блоки интерфейса.

**Примеры:**
- `widgets/header/` — Header с логотипом, меню, профилем
- `widgets/masterCard/` — Card мастера (фото, рейтинг, кнопка, отзывы)
- `widgets/orderCard/` — Card заказа со статусом и кнопками действий
- `widgets/sidebar/` — Боковая панель меню
- `widgets/footer/` — Footer

**Структура виджета:**
```
widgets/masterCard/
├── index.ts
├── MasterCard.tsx            # основной компонент
├── MasterCard.module.scss    # стили
└── types.ts                  # специфичные типы
```

**Импорт из widgets:**
```typescript
import { MasterCard } from '@widgets/masterCard';
```

### 4. `shared/` — Общая функциональность
Утилиты, компоненты и логика, используемые по всему проекту.

**Подпапки:**

#### `shared/api/` — API-клиент
```typescript
// shared/api/index.ts
import { api, handleApiError } from '@shared/api';

// Использование готового инстанса axios с interceptors
// Автоматически добавляет токен авторизации из Zustand store
const { data } = await api.get('/masters');
await api.post('/orders', { data });

// Обработка ошибок
try {
  await api.post('/orders', { data });
} catch (error) {
  const apiError = handleApiError(error);
  console.error(apiError.message, apiError.statusCode);
}
```

#### `shared/hooks/` — Custom Hooks
```typescript
// shared/hooks/useAsync.ts
import { useAsync } from '@shared/hooks';

const { data, loading, error } = useAsync(() => fetchMasters());
```

#### `shared/types/` — Глобальные типы
```typescript
// shared/types/index.ts
export type UserRole = 'client' | 'master' | 'admin' | 'guest';
export interface Order { ... }
```

#### `shared/constants/` — Константы приложения
```typescript
// shared/constants/index.ts
export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  MASTER: (id) => `/master/${id}`,
};

export const ORDER_STATUSES = {
  SEARCHING: 'searching',
  CONFIRMED: 'confirmed',
  ...
};
```

#### `shared/ui/` — UI-Kit
Базовые переиспользуемые компоненты:
```typescript
import { Button, Card, Input } from '@shared/ui';

<Button variant="primary" size="md">Заказать</Button>
<Card>Содержимое карточки</Card>
<Input placeholder="Поиск..." />
```

#### `shared/lib/` — Низкоуровневые утилиты
- Форматирование дат
- Валидация
- Трансформация данных
- И т.д.

## Правила импорта в FSD

### ✅ Правильно

```typescript
// Импорты по слоям (сверху вниз)
import { MasterCard } from '@widgets/masterCard';
import { BookingForm } from '@features/booking/ui';
import { Order } from '@entities/order';
import { Button } from '@shared/ui';
import { formatDate } from '@shared/lib';

// Импорты внутри слоя
import { useSearch } from '@features/search/model';
import { SearchForm } from '@features/search/ui';
```

### ❌ Неправильно

```typescript
// Импорт вверх по слоям
import { Header } from '@widgets/header';  // В entities
import { BookingForm } from '@features/booking/ui';  // В entities

// Относительные пути вместо алиасов
import { Button } from '../../../shared/ui';
import { Order } from '../../../../entities/order';

// Циклические зависимости
// features/booking импортирует из features/chat
```

## Конвенции именования

### Компоненты
- **PascalCase** для компонентов React: `MasterCard.tsx`, `BookingForm.tsx`
- Если компонент — default экспорт, используйте **kebab-case** для папки: `widgets/master-card/`

### Файлы утилит/хуков
- **camelCase** для функций: `useAsync.ts`, `formatDate.ts`, `validatePhone.ts`

### Папки features
- **camelCase**: `features/booking`, `features/search`, `features/reviews`

### Папки entities
- **camelCase** (обычно в единственном числе): `entities/user`, `entities/order`, `entities/service`

## Пример структуры — Feature "Auth"

```
features/auth/
├── index.ts                          # экспорт публичного API
├── ui/
│   ├── LoginForm.tsx                 # форма входа
│   ├── RegisterForm.tsx              # форма регистрации
│   ├── OtpInput.tsx                  # ввод OTP
│   └── AuthLayout.tsx                # layout для страниц auth
├── model/
│   ├── hooks/
│   │   ├── useAuth.ts                # состояние пользователя, авторизация
│   │   └── useOtp.ts                 # логика OTP
│   └── types.ts                      # типы фичи (AuthState, etc.)
├── api/
│   └── authApi.ts                    # POST /auth/send-otp, /auth/verify-otp
├── lib/
│   └── validatePhone.ts              # валидация номера телефона
└── constants.ts                      # константы (timeout OTP, и т.д.)
```

## Конфигурация (tsconfig, eslint, tailwind)

### tsconfig.json — Алиасы
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@entities/*": ["./src/entities/*"],
      "@features/*": ["./src/features/*"],
      "@widgets/*": ["./src/widgets/*"],
      "@shared/*": ["./src/shared/*"],
      "@lib/*": ["./src/lib/*"],
      "@app/*": ["./app/*"]
    }
  }
}
```

### tailwind.config.ts — Content
```typescript
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './src/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
  ],
  ...
};
```

### ESLint — Проверка границ (опционально)
В будущем добавить `eslint-plugin-boundaries` для автоматической проверки импортов.

## Как добавить новую фичу

1. Создайте папку `features/myFeature/`
2. Создайте подпапки: `ui/`, `model/`, `api/`, `lib/`
3. Напишите компоненты, типы, hooks
4. Экспортируйте публичный API в `index.ts`
5. Используйте в `app/` или в других `features`/`widgets`

**Пример:**
```typescript
// features/myFeature/index.ts
export { MyFeatureComponent } from './ui/MyFeatureComponent';
export { useMyFeature } from './model/hooks';
export type { MyFeatureState } from './model/types';
```

## Полезные команды

```bash
npm run dev           # Запустить dev-сервер
npm run build         # Сборка для production
npm run lint          # ESLint проверка
npm run lint --fix    # Автоисправление lint-ошибок
npx tsc --noEmit      # Проверка TypeScript типов
```

## Ссылки и ресурсы

- [Feature-Sliced Design (официальный сайт)](https://feature-sliced.design)
- [Next.js App Router документация](https://nextjs.org/docs/app)
- [TypeScript handbook](https://www.typescriptlang.org/docs)

## Контакты и вопросы

Если у вас есть вопросы по архитектуре, напишите в документацию проекта или обсудите в команде.
