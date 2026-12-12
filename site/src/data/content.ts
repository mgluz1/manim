// Conteúdo do site. Fonte de cada dado ao lado.
// Tudo que não tem fonte é marcado [CONFIRMAR] na tela e no PLAN.md.

const WHATS_NUMBER = '5562992364060' // arte de divulgação: (62) 9 9236-4060
const WHATS_MSG = encodeURIComponent(
  'Olá, Professor Manim! Quero garantir minha vaga no Pré-Vestibular.',
)

export const contato = {
  whatsappHref: `https://wa.me/${WHATS_NUMBER}?text=${WHATS_MSG}`,
  whatsappLabel: '(62) 9 9236-4060',
  // perfil do post enviado pelo Miguel (README do zip)
  instagramHandle: '@matematica.professormanim',
  instagramHref: 'https://www.instagram.com/matematica.professormanim/',
  // arte: www.professormanin.com (domínio não resolve hoje) [CONFIRMAR]
  site: 'www.professormanin.com',
  cidade: 'Goiânia - GO', // bio do Instagram @professor_manim
}

// arte de divulgação
export const fatos = [
  { valor: 3, sufixo: 'h', titulo: 'de teoria e exercícios', nota: 'em cada aula' },
  { valor: 1, sufixo: 'h', titulo: 'de plantão de dúvidas', nota: 'pra nada ficar pra trás' },
  { valor: 20, sufixo: '', titulo: 'vagas por turma', nota: 'e só isso' },
  { valor: 100, sufixo: '%', titulo: 'presencial', nota: 'olho no olho, em Goiânia' },
]

// bio do Instagram @professor_manim
// placa da recepção (foto do post): "Matemática · Prof. Ms. Dilermano H. de Arruda"
export const professor = {
  nome: 'Dilermano Honório de Arruda',
  titulo: 'Prof. Ms.',
}

export const bio = {
  titulo: 'Mestre em matemática para vestibulares e concursos',
  lema: 'Transformando dúvidas em aprovações',
}

export const marquee = [
  'Descomplicando a Matemática',
  'x² − 9',
  'Pré-Vestibular',
  '√Δ',
  'O seu futuro me interessa',
  'π',
  'Aulas presenciais',
  'Σ',
  'Plantão de dúvidas',
  'ƒ(x)',
]
