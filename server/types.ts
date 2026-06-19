export type ContactMethod = 'whatsapp' | 'telegram' | 'phone'

export interface OrderPayload {
  modelDescription: string
  name: string
  contactMethod: ContactMethod
  contact: string
}
