# KORY AI

Исходный React-интерфейс подключён к серверному прокси Gemini: API-ключ не входит в frontend bundle.

## Локальный запуск

1. Установите Node.js 22 LTS с npm.
2. Скопируйте `.env.example` в `.env` и укажите ключ Google Gemini в `GEMINI_API_KEY`.
3. Выполните `npm install`, затем `npm run build` и `npm start`.
4. Откройте `http://localhost:8080`.

Ключ Gemini создаётся в Google AI Studio и должен храниться как secret в Cloud Run, не в React-коде.

## Windows EXE

На Windows с Node.js/npm выполните `npm install` и `npm run dist:win`. Установщик появится в `release/`. Desktop-оболочка запускает локальный backend вместе с интерфейсом. Для работы чата задайте `GEMINI_API_KEY` в окружении Windows перед запуском программы либо подготовьте локальный `.env` рядом с проектом при разработке. Ключ Gemini нужен владельцу приложения.

## Публикация на Google Cloud Run

В Google Cloud проекте включите Cloud Run и Artifact Registry, затем выполните из корня проекта:

```powershell
gcloud config set project YOUR_PROJECT_ID
gcloud run deploy kory-ai --source . --region europe-west1 --allow-unauthenticated --set-secrets GEMINI_API_KEY=GEMINI_API_KEY:latest --set-env-vars GEMINI_MODEL=gemini-4-hydrogen
```

Перед деплоем создайте secret командой `"YOUR_GEMINI_KEY" | gcloud secrets create GEMINI_API_KEY --data-file=-`, а затем дайте service account Cloud Run доступ `Secret Manager Secret Accessor`. Публичный сайт и API будут доступны на одном Cloud Run URL. Публикация требует авторизованного Google Cloud проекта; файлы проекта сами по себе не могут создать домен или выполнить вход в ваш аккаунт.



## Публикация на Vercel

Импортируйте проект в Vercel, используйте 
pm run build и добавьте переменную GEMINI_API_KEY для Production, Preview и Development. После деплоя Vercel выдаст адрес вида kory-ai.vercel.app. Ключ не добавляйте в React-код.
