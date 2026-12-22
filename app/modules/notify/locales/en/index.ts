import type ptBr from '../pt-br'

// Tradução em inglês. Tipada contra o pt-br: chave faltando ou sobrando quebra o typecheck.
const en: typeof ptBr = {
  titleBefore: 'Be the first to know when the',
  titleAccent: 'tide',
  titleAfter: 'rolls in',
  description:
    'Leave your e-mail and we will tell you about the date, the call for papers and ticket sales. No spam.',
  emailLabel: 'Your best e-mail',
  emailPlaceholder: 'you@example.com',
  submit: 'Notify me',
  submitting: 'Sending…',
  success: "Done! You're on the list and will get the news first.",
  emailRequired: 'Enter your e-mail.',
  emailInvalid: "That e-mail doesn't look valid.",
  tooManyAttempts: 'Too many attempts in a row. Wait a moment and try again.',
  genericError: "We couldn't sign you up right now. Please try again in a moment.",
}

export default en
