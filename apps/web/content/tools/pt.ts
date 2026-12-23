import type { ToolPagesContent } from './types.ts';

export const pt: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Gerador de código QR com logo grátis',
    description:
      'Coloque seu logo no centro de um código QR e veja na hora se ele ainda lê. Grátis, sem cadastro nem marca-d’água, e a imagem fica no seu dispositivo.',
    h1: 'Gerador de código QR com logo',
    name: 'Código QR com logo',
    card: 'Seu logo no centro, verificado na hora.',
    intro:
      'Solte seu logo aqui embaixo e ele vai para o meio do código. O gerador reforça o código para abrir espaço e depois lê o resultado para dizer se os celulares conseguirão escanear.',
    how: {
      title: 'Como coloco meu logo em um código QR?',
      steps: [
        'Cole seu link ou escolha outro tipo de conteúdo.',
        'Na aba Logo, adicione sua imagem ou escolha um ícone e ajuste o tamanho.',
        'Espere aparecer “Verificado: ele lê” e baixe o código em PNG, SVG ou PDF.',
      ],
    },
    tips: {
      title: 'Arquivo, tamanho e o que fazer se a verificação falhar',
      items: [
        'Arquivo: PNG, JPEG, WebP, GIF ou SVG. Antes, corte o espaço vazio em volta do logo: ele parece maior sem cobrir mais do código.',
        'Tamanho: comece com 22 % da largura, o valor inicial. O controle para em 30 %, porque um logo maior cobre pontos demais.',
        'A verificação falhou? Clique na correção sugerida. Se não houver nenhuma, encurte o link: um código com menos pontos aceita melhor um logo.',
      ],
    },
    faq: [
      {
        q: 'Meu logo é enviado para algum lugar?',
        a: 'Não. Seu navegador abre a imagem e a desenha no código. Nem o logo nem o link vão para um servidor.',
      },
      {
        q: 'Preciso ajustar a correção de erros?',
        a: 'Não. Ao adicionar um logo, ela passa para H, o nível mais forte, e volta ao normal quando você o remove. Ainda dá para escolher um nível na aba Avançado.',
      },
      {
        q: 'Posso usar um logo largo ou o nome completo da empresa?',
        a: 'Sim, mas ele é reduzido para caber em um quadrado e as letras ficam pequenas. O símbolo ou as iniciais são mais fáceis de reconhecer; o nome completo pode ir na moldura.',
      },
    ],
  },
};
