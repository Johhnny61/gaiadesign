import type { OrderPayload } from './types.js'

const CONTACT_LABELS: Record<string, string> = {
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  phone: 'Телефон',
}

function getCredentials() {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    throw new Error('TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID должны быть заданы в .env')
  }

  return { token, chatId }
}

function formatCaption(order: OrderPayload): string {
  const method = CONTACT_LABELS[order.contactMethod] ?? order.contactMethod

  return [
    '🧵 <b>Новая заявка — Gaia Design</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(order.name)}`,
    `<b>Способ связи:</b> ${escapeHtml(method)}`,
    `<b>Контакт:</b> ${escapeHtml(order.contact)}`,
    '',
    '<b>Описание модели:</b>',
    escapeHtml(order.modelDescription),
  ].join('\n')
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export async function sendOrderToTelegram(
  order: OrderPayload,
  photo: { buffer: Buffer; originalname: string; mimetype: string },
): Promise<void> {
  const { token, chatId } = getCredentials()
  const caption = formatCaption(order)

  const formData = new FormData()
  formData.append('chat_id', chatId)
  formData.append('caption', caption)
  formData.append('parse_mode', 'HTML')
  formData.append(
    'photo',
    new Blob([photo.buffer], { type: photo.mimetype }),
    photo.originalname,
  )

  const response = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
    method: 'POST',
    body: formData,
  })

  const result = (await response.json()) as { ok: boolean; description?: string }

  if (!response.ok || !result.ok) {
    throw new Error(result.description ?? 'Не удалось отправить заявку в Telegram')
  }
}
