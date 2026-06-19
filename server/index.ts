import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sendOrderToTelegram } from './telegram.js'
import type { ContactMethod } from './types.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT) || 3001
const isProduction = process.env.NODE_ENV === 'production'

const app = express()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Допустимы только изображения'))
    }
  },
})

const allowedContactMethods: ContactMethod[] = ['whatsapp', 'telegram', 'phone']

app.use(cors({ origin: isProduction ? false : true }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof multer.MulterError) {
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Файл слишком большой (макс. 10 МБ)' : err.message
    res.status(400).json({ error: message })
    return
  }
  next(err)
})

app.post('/api/orders', upload.single('photo'), async (req, res) => {
  try {
    const { modelDescription, name, contactMethod, contact } = req.body as Record<string, string>
    const photo = req.file

    if (!modelDescription?.trim()) {
      res.status(400).json({ error: 'Описание модели обязательно' })
      return
    }
    if (!name?.trim()) {
      res.status(400).json({ error: 'Имя обязательно' })
      return
    }
    if (!contactMethod || !allowedContactMethods.includes(contactMethod as ContactMethod)) {
      res.status(400).json({ error: 'Укажите способ связи' })
      return
    }
    if (!contact?.trim()) {
      res.status(400).json({ error: 'Контактные данные обязательны' })
      return
    }
    if (!photo) {
      res.status(400).json({ error: 'Фото модели обязательно' })
      return
    }

    await sendOrderToTelegram(
      {
        modelDescription: modelDescription.trim(),
        name: name.trim(),
        contactMethod: contactMethod as ContactMethod,
        contact: contact.trim(),
      },
      {
        buffer: photo.buffer,
        originalname: photo.originalname,
        mimetype: photo.mimetype,
      },
    )

    res.json({ success: true })
  } catch (error) {
    console.error('Order submission error:', error)
    const message = error instanceof Error ? error.message : 'Внутренняя ошибка сервера'
    res.status(500).json({ error: message })
  }
})

if (isProduction) {
  const distPath = path.join(__dirname, '../dist')
  app.use(express.static(distPath))

  app.get('/{*splat}', (req, res) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({ error: 'Not found' })
      return
    }
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
