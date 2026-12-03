import type ptBr from '../pt-br'

// Tradução em inglês. Tipada contra o pt-br: chave faltando ou sobrando quebra o typecheck.
const en: typeof ptBr = {
  eyebrow: 'Schedule',
  titleBefore: 'The tide is',
  titleAccent: 'rising',
  description:
    "The schedule doesn't exist yet, but the path to it is already mapped out. Here's what is coming; dates will be announced here.",
  stepsLabel: 'Steps until the event',
  statusOpen: 'Open',
  statusUpcoming: 'Date to be announced',
  interestTitle: 'Interest list',
  interestText: 'Open now. Leave your e-mail and get every update first.',
  cfpTitle: 'Call for papers',
  cfpText: 'Submit your talk or workshop proposal to the event tracks.',
  programTitle: 'Published schedule',
  programText: 'Rooms, times and sessions so you can build your personal agenda.',
  ticketsTitle: 'Tickets',
  ticketsText: 'Batches sold via Pix, credit card or boleto, with QR-code tickets.',
}

export default en
