/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_USERS_URL: string
  readonly VITE_API_CORE_URL: string
  readonly VITE_ADMIN_REGISTER_CODE: string
  readonly VITE_TICKET_PRICE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
