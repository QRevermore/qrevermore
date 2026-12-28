import type { MorePagesContent } from './types.ts';

export const pt: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'QR code verde em uma moldura em forma de balão de fala, com o texto “Escreva para nós”.',
      caption: 'Um QR code de WhatsApp na moldura Balão, feito com este gerador.',
    },
    start: 'Começar com este modelo e uma folha de adesivos',
    uses: {
      title: 'Para que serve um QR code do WhatsApp?',
      items: [
        {
          name: 'Delivery',
          text: 'Na sacola ou na embalagem: “Oi, quero pedir de novo”. O cliente fiel pede direto com você.',
        },
        {
          name: 'Vitrine',
          text: 'Com a loja fechada, alguém pergunta o preço ou o tamanho, e você responde de manhã.',
        },
        {
          name: 'Prestador de serviço',
          text: 'No carro ou no recibo: o cliente manda a foto do vazamento antes da visita.',
        },
        {
          name: 'Aluguel de temporada',
          text: 'Na geladeira: o hóspede chama você com um scan, e o nome do apartamento já vai na mensagem.',
        },
      ],
    },
    detail: {
      title: 'Que primeira mensagem escrever?',
      items: [
        { name: 'Para receber pedidos', text: '“Oi! Quero fazer um pedido para retirar às…”' },
        {
          name: 'Para fazer orçamento',
          text: '“Olá, preciso de um orçamento para… Segue uma foto.”',
        },
        {
          name: 'Para saber onde viram você',
          text: '“Oi, vi seu cartaz no metrô.” Faça um QR code por lugar, cada um com sua mensagem.',
        },
      ],
    },
    faq: [
      {
        q: 'A mensagem é enviada sozinha quando alguém escaneia?',
        a: 'Não. O WhatsApp abre com o texto pronto, e a pessoa pode mudar. Nada sai antes de ela tocar em Enviar.',
      },
      {
        q: 'Dá para abrir um grupo do WhatsApp com QR code?',
        a: 'Sim, mas com o tipo Link: nas configurações do grupo, copie o link de convite e cole aqui. Quem escanear pode pedir para entrar, então use esse QR code só em lugares de confiança.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'QR code escuro em uma moldura com o texto “Escaneie para salvar meu contato”.',
      caption: 'Um QR code de contato pronto para o cartão de visita, feito com este gerador.',
    },
    start: 'Começar com este modelo e o cartão de visita para imprimir',
    uses: {
      title: 'Onde usar um QR code de contato?',
      items: [
        {
          name: 'Cartão de visita',
          text: 'No verso, para deixar a frente limpa. Seu número fica no celular mesmo se o cartão sumir.',
        },
        {
          name: 'Crachá de feira',
          text: 'O visitante escaneia o crachá ou o estande, e ninguém precisa soletrar e-mail no meio do barulho.',
        },
        {
          name: 'Assinatura de e-mail',
          text: 'Quem lê no computador escaneia a tela e já tem você no celular.',
        },
        { name: 'Recepção', text: 'Um só QR code com o telefone, o endereço e o site da empresa.' },
      ],
    },
    detail: {
      title: 'Quais dados colocar?',
      items: [
        { name: 'Sempre', text: 'Nome, sobrenome, celular e e-mail.' },
        {
          name: 'Para o trabalho',
          text: 'Empresa, cargo e site: ajudam a pessoa a lembrar de onde conhece você.',
        },
        {
          name: 'Só se for útil',
          text: 'Endereço e observação. Cada campo acrescenta pontos, e um QR code denso pede mais espaço no cartão.',
        },
      ],
    },
    faq: [
      {
        q: 'Posso colocar minha foto no contato?',
        a: 'Dentro do QR code, não: uma foto é grande demais. Coloque o link do seu perfil no campo do site.',
      },
      {
        q: 'Funciona no iPhone e no Android?',
        a: 'Sim. A câmera reconhece o contato e oferece para salvar, sem instalar aplicativo.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'QR code em uma moldura com cinco estrelas e o texto “Escaneie para avaliar”.',
      caption: 'Um QR code de avaliação na moldura Estrelas, feito com este gerador.',
    },
    start: 'Começar com este modelo e uma folha de adesivos',
    uses: {
      title: 'Onde colocar o QR code de avaliação?',
      items: [
        { name: 'Restaurante', text: 'Junto com a conta, enquanto o sabor ainda está na memória.' },
        {
          name: 'Salão de beleza',
          text: 'Perto do espelho ou do caixa, logo depois do “Gostou?”.',
        },
        {
          name: 'Oficina',
          text: 'Na nota, com uma frase curta como “Ficou bom? Conte para a gente”.',
        },
        {
          name: 'Loja virtual',
          text: 'Em um cartão dentro do pacote, para clientes que você nunca encontra.',
        },
      ],
    },
    detail: {
      title: 'Como encontro meu link de avaliação do Google?',
      ordered: true,
      items: [
        {
          name: 'Abra o perfil',
          text: 'No computador, entre na conta do Google que administra a empresa e acesse seu Perfil da Empresa.',
        },
        {
          name: 'Abra as avaliações',
          text: 'Selecione “Ler avaliações” e depois “Receba mais avaliações”.',
        },
        {
          name: 'Copie o link',
          text: 'Selecione “Copiar” ao lado do link e cole no formulário acima.',
        },
      ],
    },
    faq: [
      {
        q: 'O Google já me dá um QR code. Por que fazer outro?',
        a: 'O do Google abre a mesma página e funciona bem. Aqui você acrescenta suas cores, uma moldura que diz o que fazer e uma folha pronta para imprimir.',
      },
      {
        q: 'Posso dar desconto em troca de avaliação?',
        a: 'Não. Para o Google, recompensar uma avaliação, a mudança ou a retirada dela é engajamento falso, e seu perfil pode sofrer restrições.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'QR code em uma moldura em forma de ingresso com o texto “Escaneie para o evento”.',
      caption: 'Um QR code de evento na moldura Ingresso, feito com este gerador.',
    },
    start: 'Começar com este modelo e um display de mesa',
    uses: {
      title: 'O que um QR code pode fazer em um evento?',
      items: [
        {
          name: 'Antes',
          text: 'No cartaz: a pessoa salva a data ou abre a venda de ingressos na hora em que se interessa.',
        },
        {
          name: 'Na entrada',
          text: 'Em uma placa: a programação, o mapa ou o Wi-Fi, sem distribuir papel.',
        },
        {
          name: 'Durante',
          text: 'Nas mesas: os convidados colocam as fotos em um álbum compartilhado.',
        },
        {
          name: 'Depois',
          text: 'No último slide: a apresentação ou um formulário para ouvir o público.',
        },
      ],
    },
    detail: {
      title: 'Qual tipo escolher?',
      items: [
        {
          name: 'Para salvar a data: Evento',
          text: 'O dia, a hora e o local ficam no QR code e vão para a agenda do celular, mesmo sem internet.',
        },
        {
          name: 'Para os ingressos: Link',
          text: 'Cole o endereço da página de compra ou de inscrição.',
        },
        {
          name: 'Para a programação: Link',
          text: 'Cole o endereço de uma página ou de um PDF on-line. Dá para corrigir depois de imprimir, desde que o endereço não mude.',
        },
        {
          name: 'Para juntar as fotos: Link',
          text: 'Crie um álbum compartilhado em que os convidados possam adicionar fotos e cole o link de convite.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Um só QR code pode salvar a data e vender ingressos?',
        a: 'Diretamente, não: cada QR code faz uma coisa. Coloque os dois botões na página do evento ou imprima dois QR codes com um texto claro embaixo.',
      },
      {
        q: 'Posso fazer um ingresso diferente para cada convidado?',
        a: 'O gerador em lote cria uma lista de QR codes únicos, mas o QRevermore não confere na porta. Para entrada paga, use um serviço de ingressos.',
      },
    ],
  },
};
