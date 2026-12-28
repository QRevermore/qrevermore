import type { StudyContent } from './types.ts';

export const pt: StudyContent = {
  title: 'QR codes após um teste grátis: o estudo',
  description:
    'Sete ferramentas, um QR code criado em cada teste grátis e escaneado de novo depois do fim: o método, as datas, uma tabela e os dados brutos.',
  h1: 'O que acontece com um QR code depois do teste grátis?',
  intro:
    'Algumas ferramentas oferecem um teste grátis, e os códigos criados nele podem mudar quando o teste termina. Para saber o que uma pessoa vê, criamos um código em cada ferramenta e escaneamos de novo depois do teste.',
  disclosure:
    'Nós fazemos o QRevermore, um gerador gratuito que só cria códigos estáticos: leve isso em conta ao ler esta página. Ela traz fatos e datas, sem notas. As ferramentas cujos códigos continuam funcionando aparecem exatamente como as outras.',
  pending:
    'Em preparação: nenhum código foi escaneado de novo ainda, então esta página não tem resultados.',
  chosen: {
    title: 'Quais ferramentas, e como foram escolhidas?',
    paragraphs: [
      'A lista foi fechada em 28 de dezembro de 2026, antes de criar qualquer código. Uma ferramenta entra se o próprio site dela, lido nesse dia, oferece um teste grátis com códigos dinâmicos e diz que não é preciso cartão ou que nada é cobrado sem assinatura.',
      'O QR.io ficou de fora: as páginas que lemos não dizem nem uma coisa nem outra. Se uma ferramenta pedir cartão no cadastro, ela sai da lista, e esta página diz isso.',
    ],
  },
  method: {
    title: 'Como o teste é feito?',
    items: [
      'Uma conta nova por ferramenta, no teste grátis, sem pagamento. Um código dinâmico por ferramenta, com as configurações padrão.',
      'Todos os códigos levam à nossa página inicial, com o nome da ferramenta no endereço: https://qrevermore.com/?trial=…',
      'No primeiro dia, lemos o que o código contém, nosso endereço ou um da ferramenta que redireciona para ele, e conferimos que ele abre nossa página. O fim do teste mostrado na conta é anotado.',
      'Os códigos são criados até 5 de janeiro de 2027 e escaneados de novo em 20 de janeiro de 2027, depois do fim de todos os testes, com o mesmo celular. Se um teste terminar mais tarde, o código dele é escaneado no dia seguinte.',
      'Anotamos o que o celular mostra, com a data, e guardamos capturas datadas da conta e de cada leitura. Elas estão disponíveis a pedido.',
    ],
  },
  results: {
    title: 'Resultados',
    tool: 'Ferramenta',
    trial: 'Teste anunciado',
    says: 'O que a ferramenta diz que acontece depois',
    kind: 'O que o código contém',
    created: 'Criado em',
    scanned: 'Escaneado de novo em',
    outcome: 'O que o celular mostrou',
    unknown: 'Ainda não se sabe',
    source: 'Fonte',
    checked: 'lida em {date}',
    csv: 'Baixar os resultados brutos (CSV)',
  },
  limits: {
    title: 'O que este teste não mostra',
    items: [
      'Um código por ferramenta, um celular, um país: outra conta ou outro dia pode dar outro resultado.',
      'Só a situação no dia da leitura. Um código que funciona nesse dia pode parar depois, e uma ferramenta pode mudar suas regras.',
      'Só os testes grátis: planos pagos e planos gratuitos sem teste não são avaliados.',
      'Um código estático contém o próprio endereço e não precisa de nenhum serviço: isto não o afeta.',
    ],
  },
  corrections: {
    title: 'Um erro?',
    text: 'Escreva para {email} com a página ou a captura que mostra o erro. Cada correção aparece aqui com a data.',
    none: 'Nenhuma correção até agora.',
  },
  says: {
    stops: 'Os códigos dinâmicos param de funcionar sem assinatura.',
    screen:
      'Os códigos continuam funcionando, depois de uma tela da ferramenta de cerca de 3 segundos.',
    limited:
      'A conta passa para o plano gratuito. Os códigos mais novos são pausados se houver mais do que ele permite.',
    twoWithAds: 'Até dois códigos dinâmicos continuam ativos, com anúncios.',
  },
  kind: {
    static: 'Nosso endereço',
    redirect: 'Um endereço da ferramenta, que redireciona',
  },
  outcome: {
    opens: 'Nossa página',
    screenFirst: 'Uma página da ferramenta, depois a nossa',
    toolPage: 'Uma página da ferramenta no lugar da nossa',
    nothing: 'Um erro, ou nada',
  },
};
