/// <reference types="vite/client" />

/** Vite 注入的环境变量（以 VITE_ 为前缀） */
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
