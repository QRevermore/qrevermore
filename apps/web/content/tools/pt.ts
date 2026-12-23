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
  'restaurant-menu-qr-code': {
    title: 'Código QR para cardápio de restaurante',
    description:
      'Transforme o link do cardápio em um display de mesa pronto para imprimir. Grátis, sem conta nem mensalidade, e o código vale mesmo se os pratos mudarem.',
    h1: 'Código QR para cardápio de restaurante',
    name: 'Código QR de cardápio',
    card: 'Do link do cardápio ao display de mesa.',
    intro:
      'Cole o link do seu cardápio e imprima o display de mesa. As cores, a moldura e o texto “Escaneie para ver o cardápio” já estão prontos, e o código leva o seu próprio link, sem assinatura por trás.',
    how: {
      title: 'Como levo meu cardápio até a mesa?',
      steps: [
        'Coloque o cardápio na internet e copie o link. Não tem site? Um PDF em uma pasta compartilhada on-line também serve.',
        'Cole o link aqui embaixo. Mude as cores ou adicione seu logo, se quiser.',
        'Abra o display de mesa, baixe o PDF, imprima em 100 % e dobre no meio.',
      ],
    },
    tips: {
      title: 'Link, atualizações e tamanho de impressão',
      items: [
        'Onde hospedar: seu site, sua página de reservas ou pedidos, ou um PDF compartilhado. Antes, abra o link em uma janela anônima para ter certeza de que ninguém precisará fazer login.',
        'Mudou prato ou preço: mantenha o mesmo endereço e troque o que ele mostra. O código impresso não muda.',
        'Na mesa: 3 cm é o mínimo, 5 cm é confortável. O display imprime o código maior que isso, e o cliente escaneia sem tirar da mesa.',
      ],
    },
    faq: [
      {
        q: 'Preciso pagar todo mês para o código funcionar?',
        a: 'Não. O código contém o seu link e mais nada: não há assinatura, e ele não depende de o QRevermore continuar no ar.',
      },
      {
        q: 'Um código só pode abrir o cardápio em vários idiomas?',
        a: 'Sim, se a sua página oferecer a escolha de idioma. Outra opção é um código por idioma, com o idioma escrito na moldura.',
      },
      {
        q: 'Posso imprimir um código diferente para cada mesa?',
        a: 'Sim, se o seu sistema de pedidos der um link por mesa. Cole a lista na geração em massa para criar todos os códigos de uma vez.',
      },
    ],
  },
};
