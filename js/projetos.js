/*
  Lista de projetos do portfólio.
  Para adicionar um projeto, copie um bloco { ... }, cole no fim da lista e mude os textos.

  tipo: "pratico" ou "academico"
  desenho: conteúdo de um SVG de 320 x 200 (pode ser trocado por uma tag <image>)
*/
const PROJETOS = [
  {
    titulo: 'Notebook antigo com SSD novo',
    tipo: 'pratico',
    descricao: 'Troca do disco por SSD, cópia dos arquivos e instalação limpa do sistema em um notebook de estudos.',
    tecnologias: ['Windows 11', 'SSD SATA', 'Cópia de segurança'],
    desenho: `
      <rect x="85" y="45" width="150" height="92" rx="8" fill="none" stroke="#7cc4f5" stroke-width="3"/>
      <path d="M65 150h190l-10 12H75z" fill="#7cc4f5"/>
      <rect x="128" y="72" width="64" height="38" rx="4" fill="#fff"/>
      <path d="M138 84h30M138 96h18" stroke="#0a1f3c" stroke-width="3" stroke-linecap="round"/>`
  },
  {
    titulo: 'Rede de uma pequena loja',
    tipo: 'pratico',
    descricao: 'Organização do Wi-Fi, rede separada para clientes e uma impressora compartilhada entre três computadores.',
    tecnologias: ['Roteador', 'Wi-Fi', 'Rede de convidados'],
    desenho: `
      <path d="M160 72V104M160 104H70V128M160 104V128M160 104H250V128" fill="none" stroke="#7cc4f5" stroke-width="3"/>
      <rect x="125" y="42" width="70" height="30" rx="6" fill="#fff"/>
      <circle cx="141" cy="57" r="4" fill="#0a1f3c"/><circle cx="155" cy="57" r="4" fill="#0a1f3c"/>
      <rect x="45" y="128" width="50" height="34" rx="5" fill="#7cc4f5"/>
      <rect x="135" y="128" width="50" height="34" rx="5" fill="#7cc4f5"/>
      <rect x="225" y="128" width="50" height="34" rx="5" fill="#7cc4f5"/>`
  },
  {
    titulo: 'Controle de chamados',
    tipo: 'academico',
    descricao: 'Página para registrar pedidos de suporte, mudar a situação de cada um e filtrar os que estão abertos.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    desenho: `
      <rect x="60" y="38" width="200" height="124" rx="8" fill="#fff"/>
      <path d="M60 64h200" stroke="#0a1f3c" stroke-width="2"/>
      <circle cx="82" cy="85" r="6" fill="#7cc4f5"/><circle cx="82" cy="112" r="6" fill="#7cc4f5"/><circle cx="82" cy="139" r="6" fill="#cfd7e0"/>
      <path d="M100 85h110M100 112h85M100 139h125" stroke="#14325b" stroke-width="5" stroke-linecap="round"/>`
  }
];
