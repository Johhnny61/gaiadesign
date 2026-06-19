/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_TITLE: string
  readonly VITE_SITE_DESCRIPTION: string
  readonly VITE_BRAND_NAME: string

  readonly VITE_HERO_EYEBROW: string
  readonly VITE_HERO_TITLE: string
  readonly VITE_HERO_SUBTITLE: string
  readonly VITE_HERO_IMAGE: string
  readonly VITE_HERO_IMAGE_ALT: string
  readonly VITE_HERO_BTN_CATALOG: string
  readonly VITE_HERO_BTN_ORDER: string

  readonly VITE_ABOUT_LABEL: string
  readonly VITE_ABOUT_TITLE_LINE1: string
  readonly VITE_ABOUT_TITLE_LINE2: string
  readonly VITE_ABOUT_TEXT_1: string
  readonly VITE_ABOUT_TEXT_2: string
  readonly VITE_ABOUT_IMAGE: string
  readonly VITE_ABOUT_IMAGE_ALT: string

  readonly VITE_CATALOG_LABEL: string
  readonly VITE_CATALOG_SWIPE_HINT: string
  readonly VITE_CATALOG_PREV_ARIA: string
  readonly VITE_CATALOG_NEXT_ARIA: string
  readonly VITE_CATALOG_SLIDE_ARIA: string
  readonly VITE_CATALOG_SLIDES: string

  readonly VITE_FORM_LABEL: string
  readonly VITE_FORM_TITLE: string
  readonly VITE_FORM_MODEL_LABEL: string
  readonly VITE_FORM_MODEL_PLACEHOLDER: string
  readonly VITE_FORM_PHOTO_LABEL: string
  readonly VITE_FORM_PHOTO_DROP_TEXT: string
  readonly VITE_FORM_PHOTO_HINT: string
  readonly VITE_FORM_NAME_LABEL: string
  readonly VITE_FORM_NAME_PLACEHOLDER: string
  readonly VITE_FORM_CONTACT_METHOD_LABEL: string
  readonly VITE_FORM_CONTACT_LABEL: string
  readonly VITE_FORM_CONTACT_PLACEHOLDER: string
  readonly VITE_FORM_SUBMIT: string
  readonly VITE_FORM_SUBMITTING: string
  readonly VITE_FORM_SUCCESS_TITLE: string
  readonly VITE_FORM_SUCCESS_TEXT: string
  readonly VITE_FORM_NEW_ORDER: string
  readonly VITE_FORM_ERROR_SUBMIT: string
  readonly VITE_FORM_CONTACT_METHODS: string
  readonly VITE_FORM_ERROR_MODEL_MIN: string
  readonly VITE_FORM_ERROR_PHOTO: string
  readonly VITE_FORM_ERROR_NAME: string
  readonly VITE_FORM_ERROR_CONTACT_METHOD: string
  readonly VITE_FORM_ERROR_CONTACT: string

  readonly VITE_PROCESS_LABEL: string
  readonly VITE_PROCESS_TITLE: string
  readonly VITE_PROCESS_DESCRIPTION: string
  readonly VITE_PROCESS_STEPS: string

  readonly VITE_FOOTER_CONTACT_LABEL: string
  readonly VITE_FOOTER_EMAIL: string
  readonly VITE_FOOTER_PHONE: string
  readonly VITE_FOOTER_PHONE_HREF: string
  readonly VITE_FOOTER_NAV_LABEL: string
  readonly VITE_FOOTER_ADDRESS_LABEL: string
  readonly VITE_FOOTER_ADDRESS_LINE1: string
  readonly VITE_FOOTER_ADDRESS_LINE2: string
  readonly VITE_FOOTER_DOCS_LABEL: string
  readonly VITE_FOOTER_PRIVACY_TEXT: string
  readonly VITE_FOOTER_PRIVACY_URL: string
  readonly VITE_FOOTER_COPYRIGHT: string

  readonly VITE_NAV_HOME_ARIA: string
  readonly VITE_NAV_MAIN_ARIA: string
  readonly VITE_NAV_MOBILE_ARIA: string
  readonly VITE_NAV_OPEN_MENU: string
  readonly VITE_NAV_CLOSE_MENU: string
  readonly VITE_NAV_ITEMS: string

  readonly VITE_API_ORDERS_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
