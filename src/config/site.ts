import { envJson, envString } from './env'
import { mockImages } from '../data/images'
import { getDefaultProducts } from '../data/products'
import type { CatalogSlideData, ContactMethod, NavItem, ProcessStep, Product } from '../types'

const defaultNav: NavItem[] = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О нас' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'order', label: 'Заявка' },
  { id: 'process', label: 'Процесс' },
  { id: 'footer', label: 'Контакты' },
]

const defaultCatalog: CatalogSlideData[] = [
  {
    id: 'slide-1',
    title: 'Костюмы',
    subtitle: 'Идеальная посадка и премиальные ткани',
    image: mockImages.catalog.suits,
  },
  {
    id: 'slide-2',
    title: 'Платья',
    subtitle: 'Элегантные силуэты haute couture',
    image: mockImages.catalog.dresses,
  },
  {
    id: 'slide-3',
    title: 'Верхняя одежда',
    subtitle: 'Структура, форма, безупречная отделка',
    image: mockImages.catalog.outerwear,
  },
  {
    id: 'slide-4',
    title: 'Кэжуал',
    subtitle: 'Минимализм в каждой детали',
    image: mockImages.catalog.casual,
  },
  {
    id: 'slide-5',
    title: 'Аксессуары',
    subtitle: 'Завершающий штрих вашей коллекции',
    image: mockImages.catalog.accessories,
  },
]

const defaultProcess: ProcessStep[] = [
  {
    id: 'idea',
    number: '01',
    title: 'Идея',
    description: 'Обсуждаем концепцию, ткани и техническое задание',
  },
  {
    id: 'patterns',
    number: '02',
    title: 'Лекала',
    description: 'Разработка лекал и пробного образца',
  },
  {
    id: 'sewing',
    number: '03',
    title: 'Пошив',
    description: 'Производство на современном оборудовании',
  },
  {
    id: 'qc',
    number: '04',
    title: 'ОТК',
    description: 'Многоступенчатый контроль качества',
  },
  {
    id: 'delivery',
    number: '05',
    title: 'Доставка',
    description: 'Аккуратная упаковка и отправка заказа',
  },
]

const defaultContactMethods: { value: ContactMethod; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'phone', label: 'Телефон' },
]

export const siteConfig = {
  meta: {
    title: envString('VITE_SITE_TITLE', 'Gaia Design — Premium Clothing Manufacturing'),
    description: envString(
      'VITE_SITE_DESCRIPTION',
      'Gaia Design — премиальное производство одежды. Высокая мода, безупречное качество.',
    ),
  },

  brand: {
    name: envString('VITE_BRAND_NAME', 'Gaia Design'),
  },

  hero: {
    eyebrow: envString('VITE_HERO_EYEBROW', 'Haute Couture Manufacturing'),
    title: envString('VITE_HERO_TITLE', 'Gaia Design'),
    subtitle: envString('VITE_HERO_SUBTITLE', 'Premium Clothing Manufacturing'),
    image: envString('VITE_HERO_IMAGE', mockImages.hero),
    imageAlt: envString('VITE_HERO_IMAGE_ALT', 'Ателье высокой моды'),
    btnCatalog: envString('VITE_HERO_BTN_CATALOG', 'Каталог'),
    btnOrder: envString('VITE_HERO_BTN_ORDER', 'Заказать'),
  },

  about: {
    label: envString('VITE_ABOUT_LABEL', 'О нас'),
    titleLine1: envString('VITE_ABOUT_TITLE_LINE1', 'Искусство'),
    titleLine2: envString('VITE_ABOUT_TITLE_LINE2', 'безупречного пошива'),
    text1: envString(
      'VITE_ABOUT_TEXT_1',
      'Gaia Design — швейная фабрика, где каждая деталь имеет значение. Мы создаём одежду для брендов, ценящих премиальное качество, точность кроя и безупречную отделку.',
    ),
    text2: envString(
      'VITE_ABOUT_TEXT_2',
      'От первого эскиза до финальной упаковки — мы сопровождаем каждый этап производства с вниманием, достойным высокой моды.',
    ),
    image: envString('VITE_ABOUT_IMAGE', mockImages.about),
    imageAlt: envString('VITE_ABOUT_IMAGE_ALT', 'Процесс создания одежды в ателье Gaia Design'),
  },

  catalog: {
    label: envString('VITE_CATALOG_LABEL', 'Каталог'),
    scrollHint: envString('VITE_CATALOG_SCROLL_HINT', 'Прокрутите горизонтально'),
    openProduct: envString('VITE_CATALOG_OPEN_PRODUCT', 'Смотреть коллекцию'),
    swipeHint: envString('VITE_CATALOG_SWIPE_HINT', 'Смахните для просмотра'),
    prevAria: envString('VITE_CATALOG_PREV_ARIA', 'Предыдущий слайд'),
    nextAria: envString('VITE_CATALOG_NEXT_ARIA', 'Следующий слайд'),
    slideAria: envString('VITE_CATALOG_SLIDE_ARIA', 'Слайд'),
    slides: envJson<CatalogSlideData[]>('VITE_CATALOG_SLIDES', defaultCatalog),
  },

  products: envJson<Product[]>('VITE_PRODUCTS', getDefaultProducts()),

  productPage: {
    label: envString('VITE_PRODUCT_PAGE_LABEL', 'Коллекция'),
    order: envString('VITE_PRODUCT_PAGE_ORDER', 'Заказать'),
    back: envString('VITE_PRODUCT_PAGE_BACK', 'Назад'),
    backHome: envString('VITE_PRODUCT_PAGE_BACK_HOME', 'На главную'),
    notFound: envString('VITE_PRODUCT_PAGE_NOT_FOUND', 'Товар не найден'),
  },

  form: {
    label: envString('VITE_FORM_LABEL', 'Заявка'),
    title: envString('VITE_FORM_TITLE', 'Оформить заказ'),
    modelLabel: envString('VITE_FORM_MODEL_LABEL', 'Описание модели *'),
    modelPlaceholder: envString(
      'VITE_FORM_MODEL_PLACEHOLDER',
      'Опишите модель, ткань, размерный ряд...',
    ),
    photoLabel: envString('VITE_FORM_PHOTO_LABEL', 'Фото модели *'),
    photoDropText: envString(
      'VITE_FORM_PHOTO_DROP_TEXT',
      'Перетащите фото или нажмите для выбора',
    ),
    photoHint: envString('VITE_FORM_PHOTO_HINT', 'PNG, JPG до 10 МБ'),
    nameLabel: envString('VITE_FORM_NAME_LABEL', 'Имя *'),
    namePlaceholder: envString('VITE_FORM_NAME_PLACEHOLDER', 'Ваше имя'),
    contactMethodLabel: envString('VITE_FORM_CONTACT_METHOD_LABEL', 'Где связаться *'),
    contactLabel: envString('VITE_FORM_CONTACT_LABEL', 'Контактные данные *'),
    contactPlaceholder: envString(
      'VITE_FORM_CONTACT_PLACEHOLDER',
      'Номер телефона или никнейм',
    ),
    submit: envString('VITE_FORM_SUBMIT', 'Отправить заявку'),
    submitting: envString('VITE_FORM_SUBMITTING', 'Отправка...'),
    successTitle: envString('VITE_FORM_SUCCESS_TITLE', 'Заявка отправлена'),
    successText: envString(
      'VITE_FORM_SUCCESS_TEXT',
      'Мы свяжемся с вами в ближайшее время',
    ),
    newOrder: envString('VITE_FORM_NEW_ORDER', 'Новая заявка'),
    errorSubmit: envString(
      'VITE_FORM_ERROR_SUBMIT',
      'Не удалось отправить заявку. Попробуйте позже.',
    ),
    contactMethods: envJson<{ value: ContactMethod; label: string }[]>(
      'VITE_FORM_CONTACT_METHODS',
      defaultContactMethods,
    ),
    validation: {
      modelMin: envString(
        'VITE_FORM_ERROR_MODEL_MIN',
        'Опишите модель подробнее (минимум 10 символов)',
      ),
      photoRequired: envString('VITE_FORM_ERROR_PHOTO', 'Прикрепите фото модели'),
      nameMin: envString('VITE_FORM_ERROR_NAME', 'Введите имя'),
      contactMethod: envString('VITE_FORM_ERROR_CONTACT_METHOD', 'Выберите способ связи'),
      contactMin: envString('VITE_FORM_ERROR_CONTACT', 'Введите контактные данные'),
    },
  },

  process: {
    label: envString('VITE_PROCESS_LABEL', 'Почему мы'),
    title: envString('VITE_PROCESS_TITLE', 'Этапы производства'),
    description: envString(
      'VITE_PROCESS_DESCRIPTION',
      'Прозрачный процесс от идеи до доставки. Каждый этап контролируется командой профессионалов с многолетним опытом в индустрии моды.',
    ),
    steps: envJson<ProcessStep[]>('VITE_PROCESS_STEPS', defaultProcess),
  },

  footer: {
    contactLabel: envString('VITE_FOOTER_CONTACT_LABEL', 'Свяжитесь с нами'),
    email: envString('VITE_FOOTER_EMAIL', 'hello@gaiadesign.ru'),
    phone: envString('VITE_FOOTER_PHONE', '+7 (900) 123-45-67'),
    phoneHref: envString('VITE_FOOTER_PHONE_HREF', 'tel:+79001234567'),
    navLabel: envString('VITE_FOOTER_NAV_LABEL', 'Навигация'),
    addressLabel: envString('VITE_FOOTER_ADDRESS_LABEL', 'Адрес'),
    addressLine1: envString('VITE_FOOTER_ADDRESS_LINE1', 'Москва, ул. Примерная, 1'),
    addressLine2: envString('VITE_FOOTER_ADDRESS_LINE2', 'Пн — Пт, 10:00 — 19:00'),
    docsLabel: envString('VITE_FOOTER_DOCS_LABEL', 'Документы'),
    privacyText: envString('VITE_FOOTER_PRIVACY_TEXT', 'Политика конфиденциальности'),
    privacyUrl: envString('VITE_FOOTER_PRIVACY_URL', '#'),
    copyright: envString('VITE_FOOTER_COPYRIGHT', 'Все права защищены.'),
  },

  nav: {
    homeAria: envString('VITE_NAV_HOME_ARIA', 'На главную'),
    mainAria: envString('VITE_NAV_MAIN_ARIA', 'Основная навигация'),
    mobileAria: envString('VITE_NAV_MOBILE_ARIA', 'Мобильная навигация'),
    openMenu: envString('VITE_NAV_OPEN_MENU', 'Открыть меню'),
    closeMenu: envString('VITE_NAV_CLOSE_MENU', 'Закрыть меню'),
    items: envJson<NavItem[]>('VITE_NAV_ITEMS', defaultNav),
  },

  api: {
    ordersUrl: envString('VITE_API_ORDERS_URL', '/api/orders'),
  },
} as const
