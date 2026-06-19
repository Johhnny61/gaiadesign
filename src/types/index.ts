export type ContactMethod = 'whatsapp' | 'telegram' | 'phone'

export interface NavItem {
  id: string
  label: string
}

export interface CatalogSlideData {
  id: string
  title: string
  subtitle: string
  image: string
}

export interface Product {
  id: string
  title: string
  subtitle: string
  description: string
  coverImage: string
  images: string[]
}

export interface ProcessStep {
  id: string
  number: string
  title: string
  description: string
}

export interface OrderFormData {
  modelDescription: string
  photo: File
  name: string
  contactMethod: ContactMethod
  contact: string
}

export interface GhostButtonProps {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}

export interface SectionProps {
  id: string
  children: React.ReactNode
  className?: string
  /** Индекс секции для z-index (0 = hero). Если не задан — берётся из id */
  index?: number
}
