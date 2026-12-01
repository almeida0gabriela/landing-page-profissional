// TODO: todo texto marcado com "Seu/Sua/Descreva" é exemplo. Troque tudo pelo seu conteúdo.
// Não coloque telefone, endereço, CPF nem data de nascimento.

export const pessoa = {
  nome: 'Isadora Gabriela Almeida Bezerra',
  titulo: 'Técnico em Informática',
  frase: 'Construo sites com HTML, CSS, JavaScript e React e resolvo problemas de informática.',
  cidade: 'Pau dos Ferros, RN',
  foto: '/foto.jpeg',
  fotoAlt: 'Retrato de Gabriela sorrindo, com fundo escuro', // descreva a SUA foto
  sobre:
    'Sou estudante do curso Técnico Integrado em Informática do IFRN, campus Pau dos Ferros. Atualmente faço estágio na Motoeste Honda, concessionária de motos, onde auxilio no meio da tecnologia da informação. Gosto de criar sites e de aprender novas tecnologias. Meu objetivo é crescer na área de TI, com foco em desenvolvimento web.'
}

export const menu = [
  { id: 1, texto: 'Sobre', href: '#sobre' },
  { id: 2, texto: 'Serviços', href: '#servicos' },
  { id: 3, texto: 'Habilidades', href: '#habilidades' },
  { id: 4, texto: 'Projetos', href: '#projetos' },
  { id: 5, texto: 'Trajetória', href: '#trajetoria' },
  { id: 6, texto: 'Contato', href: '#contato' },
]

export const servicos = [
  { id: 1, nome: 'Sites e páginas web', descricao: 'Desenvolvimento de sites que funcionam bem no celular e no computador.' },
  { id: 2, nome: 'Formatação e instalação', descricao: 'Instalação do sistema operacional, de programas e de drivers.' },
  { id: 3, nome: 'Configuração de Wi-Fi', descricao: 'Instalação e ajuste de roteadores para a internet chegar em toda a casa.' },
  { id: 4, nome: 'Ajuda com programas e dispositivos', descricao: 'Orientação para resolver erros e dúvidas no uso de computadores e programas.' },
]

export const habilidades = [
  { id: 1, grupo: 'Desenvolvimento', itens: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { id: 2, grupo: 'Infraestrutura', itens: ['Redes de computadores', 'Linux', 'Manutenção de hardware'] },
  { id: 3, grupo: 'Ferramentas', itens: ['Git e GitHub', 'VS Code', 'Vite', 'Vercel'] },
  { id: 4, grupo: 'Comportamentais', itens: ['Trabalho em equipe', 'Comunicação', 'Organização', 'Vontade de aprender'] },
]

export const projetos = [
  {
    id: 1,
    nome: 'Achados e Perdidos',
    descricao: 'Sistema de registro de achados e pedidos no IFRN campus Pau do Ferros',
    imagem: '/projeto-1.png',
    imagemAlt: 'Captura de tela da página inicial do achados e perdidos',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    codigo: 'https://github.com/almeida0gabriela/achados-front',
    online: null, // use null se não houver versão online
  },]

export const trajetoria = [
  { id: 1, ano: '2024', titulo: 'Entrada no IFRN', texto: 'Comecei o curso Técnico Integrado em Informática.' },
  { id: 2, ano: '2024', titulo: 'Primeiros projetos', texto: 'Criei minhas primeiras páginas com HTML, CSS.' },
  { id: 3, ano: '2026', titulo: 'Projeto Integrador', texto: 'Desenvolvi um projeto em equipe envolvendo robotica e biologia.' },
  { id: 4, ano: '2026', titulo: 'Estágio', texto: 'Estagio na Mostoeste Honda' },
]

export const contatos = [
  { id: 1, rotulo: 'E-mail', texto: 'gabrielaallmeida0@exemplo.com', href: 'mailto:gabrielaallmeida0@exemplo.com' },
  { id: 3, rotulo: 'GitHub', texto: 'github.com/almeida0gabriela', href: 'https://github.com/almeida0gabriela' },
]
