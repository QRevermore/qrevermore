import type { CompareContent } from './types.ts';

export const pt: CompareContent = {
  title: 'Comparativo de geradores de QR grátis',
  description:
    'Conta, validade, formatos, link editável: o que o QRevermore e outros seis geradores gratuitos oferecem, cada dado com link para a página oficial.',
  h1: 'Comparativo de geradores de código QR grátis',
  intro:
    'Para um código sem conta e que nunca expira, basta um código estático, e várias ferramentas o criam de graça. O que muda são os arquivos, para onde vai o seu conteúdo e o que fica reservado a quem paga.',
  disclosure:
    'Nós fazemos o QRevermore: leve isso em conta ao ler esta página. Citamos só o que cada produto diz no próprio site, com o link e a data da verificação. O que não conseguimos verificar ficou de fora.',
  source: 'Fonte',
  checked: 'verificado em {date}',
  ours: {
    title: 'O que o QRevermore faz e o que não faz',
    items: [
      'Grátis, sem conta, sem marca-d’água e sem limite de códigos.',
      'Só códigos estáticos: seu link está no código, sem redirecionamento, então não há nada que possa expirar.',
      'PNG, JPEG, WebP, SVG, PDF e EPS, todos com suas cores, seu logo e sua moldura.',
      'O código é criado no seu navegador: o que você digita não vai para um servidor. O código-fonte é público.',
      'O que ele não faz: mudar o destino de um código impresso ou mostrar quantas vezes foi lido.',
    ],
  },
  choose: {
    title: 'Quando outra ferramenta é melhor?',
    items: [
      'Você precisa mudar o link depois de imprimir: use uma ferramenta com códigos dinâmicos, como o Canva ou um plano pago do Bitly, e veja o que acontece com eles se parar de pagar.',
      'Você quer estatísticas de leitura: os planos pagos do Bitly e o Canva Business ou Enterprise têm.',
      'Você está criando o cartaz ou panfleto inteiro: o Adobe Express e o Canva põem o código direto na arte.',
      'Seu conteúdo não muda, ou leva a uma página sua: um código estático gratuito resolve, do QRevermore ou de outra ferramenta.',
    ],
  },
  others: 'O que os outros geradores oferecem',
  cta: 'Criar um código QR grátis',
  facts: {
    'adobe-free':
      'Grátis, e seus códigos nunca expiram. São estáticos: um endereço novo pede um código novo.',
    'adobe-files': 'Baixa em PNG, JPEG ou PDF, com suas cores e seu logo.',
    'bitly-free': 'O plano gratuito dá 2 códigos QR por mês, com leituras ilimitadas.',
    'bitly-paid':
      'Os códigos gratuitos são baixados em PNG, JPEG ou SVG. Pôr um logo, mudar o destino e ver estatísticas exige um plano pago.',
    'canva-dynamic': 'Cria códigos estáticos, e dinâmicos cujo link pode ser trocado depois.',
    'canva-files': 'Salva o código em PNG, JPG, SVG ou PDF.',
    'canva-paid':
      'Trocar o logo do Canva pelo seu ícone e ver estatísticas de leitura exige o Canva Business ou Enterprise.',
    'goqr-files': 'Baixa em PNG, JPG, GIF, SVG, EPS ou PDF.',
    'goqr-data':
      'Declara não analisar os códigos criados no site e guardar as imagens por cerca de 30 segundos.',
    'qrcg-static': 'Os códigos estáticos básicos são grátis, não pedem conta e nunca expiram.',
    'qrcg-files': 'Sem conta, o arquivo é um JPG. PNG, SVG e EPS exigem uma.',
    'qrcg-trial':
      'Os códigos dinâmicos vêm em um teste de 14 dias. Quando ele acaba, são desativados e deixam de levar à sua página.',
    'monkey-free': 'Os códigos estáticos são grátis, também para empresas, e não expiram.',
    'monkey-files':
      'Baixa em PNG, SVG, PDF ou EPS. Os arquivos PDF e EPS vêm sem o logo e sem o design.',
  },
};
