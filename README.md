# ✂️ Snippet Vault — Backend
 
> NestJS REST API для збереження корисних фрагментів — посилань, нотаток та команд.
 
---
 
### 🚀 Live Demo
 
**👉 [snippet-vault-back-end.onrender.com](https://snippet-vault-back-end.onrender.com/snippet)**
 
---
 
### ⚡ Запуск локально
 
```bash
npm install
npm run start:dev
```
 
Сервер: **http://localhost:4000**
 
---
 
### 🔐 Змінні оточення
 
Створіть `.env` файл в корені проекту:
 
```env
DB_HOST=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
PORT=4000
```
 
---
 
### 📡 API ендпоінти
 
| Метод | URL | Опис |
|---|---|---|
| `GET` | `/snippet` | Список сніпетів |
| `GET` | `/snippet?q=docker` | Пошук по ключовому слову |
| `GET` | `/snippet?type=command` | Фільтр по типу |
| `GET` | `/snippet?tag=javascript` | Фільтр по тегу |
| `GET` | `/snippet?page=1&limit=10` | Пагінація |
| `GET` | `/snippet/:id` | Отримати сніпет по ID |
| `POST` | `/snippet` | Створити сніпет |
| `PATCH` | `/snippet/:id` | Оновити сніпет |
| `DELETE` | `/snippet/:id` | Видалити сніпет |
 
**Приклад тіла запиту (POST/PATCH):**
 
```json
{
  "title": "Docker run",
  "content": "docker run -it ubuntu bash",
  "tags": ["docker", "linux"],
  "type": "command"
}
```
 
> Типи (`type`): `link` | `note` | `command`
 
---
 
### 🏗️ Продакшн білд
 
```bash
npm run build
npm run start:prod
```
 
---
 
### 🛠️ Стек
 
![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?logo=mongoose&logoColor=white)