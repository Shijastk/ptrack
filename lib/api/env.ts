const required = (name: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Add it to .env.local.`,
    )
  }
  return value
}

export const env = {
  apiBaseUrl: () =>
    required('NEXT_PUBLIC_API_URL', process.env.NEXT_PUBLIC_API_URL).replace(
      /\/$/,
      '',
    ),
  turnstileSiteKey: () =>
    required(
      'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    ),
}
