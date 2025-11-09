import { openAccordion } from '../js/modules/animations.js';
import { exit, goToShoppingCart, openMenu } from '../js/modules/controls/controllerNavBar.js';
import { useUserData } from '../js/modules/utils/hooks/user/useUserData.js';

export const navItems = {
  menu: [
    {
      name: 'home',
      path: './'
    },

    {
      name: 'wallet',
      path: ''
    },

    {
      name: 'influencer',
      path: ''
    },

    {
      name: 'promoter',
      path: './cadastro-empresa.html'
    },

    {
      name: 'produtor',
      path: ''
    },

    {
      name: 'dúvidas',
      path: './faq.html'
    },

    {
      name: 'contato',
      path: './contato.html'
    }
  ],

  account: [
    {
      title: 'Minha conta',
      spans: [
        { menu: 'personalDada', name: 'Dados pessoais', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Conta bancária', onclick: '' }
      ]
    },

    {
      title: 'Minhas compras',
      spans: [
        { /*menu: 'teste',*/ name: 'Favoritos', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Meus eventos', path: 'vouchers', text: 'Click ao lado', onclick: '' }
      ]
    },
    
    {
      title: 'Pagamentos',
      spans: [{ menu: 'payment', name: 'Forma de pagamento', dropbox: true, onclick: openAccordion }]
    },
    
    {
      title: 'Portabilidade',
      spans: [{ menu: 'openfinance', name: 'Openfinance', dropbox: true, onclick: openAccordion }]
    },
    
    {
      title: 'Seguros',
      spans: [
        { menu: 'phone', name: 'Celular', dropbox: true, onclick: openAccordion },
        { menu: 'purse', name: 'Bolsas', dropbox: true, onclick: openAccordion },
        { menu: 'staff', name: 'Pessoal', dropbox: true, onclick: openAccordion },
        { menu: 'life', name: 'Vida', dropbox: true, onclick: openAccordion },
        { menu: 'auto', name: 'Carro e moto', dropbox: true, onclick: openAccordion }
      ]
    },
    
    {
      title: 'Comunicação',
      spans: [
        { menu: 'cancellationAdvance', name: 'Cancelamento e adiantamentos', dropbox: true, path: 'sac', text: 'Click ao lado para falar conosco', onclick: openAccordion },
        { menu: 'push', name: 'Push configurações', dropbox: true, onclick: openAccordion }
      ]
    },
    
    {
      title: 'Configurações',
      spans: [
        { menu: 'safety', name: 'Segurança', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Privacidade', dropbox: true, onclick: openAccordion },
        { menu: 'termsConditions', name: 'Termos e Condições de Uso', dropbox: true, onclick: openAccordion },
        { menu: 'biometric', name: 'Segurança biométrica', dropbox: true, onclick: openAccordion },
        { menu: 'u_token', name: 'U-Token', dropbox: true, onclick: openAccordion },
        { menu: 'cashless', name: 'Soluções cashless', dropbox: true, onclick: openAccordion }
      ]
    },
    
    {
      title: 'Marketplace Urbanky',
      spans: [{ menu: 'shop', name: 'Loja virtual', dropbox: true, onclick: openAccordion }]
    },
    
    {
      title: 'Urbanky add',
      spans: [{ menu: 'add', name: 'Anúncios direcionados', dropbox: true, onclick: openAccordion }]
    },

    {
      title: 'Geral',
      spans: [
        { menu: 'help', name: 'Ajuda', dropbox: true, path: 'sac', text: 'Click ao lado para falar conosco', onclick: openAccordion },
        { menu: 'faq', name: 'Faq', dropbox: true, path: 'sac', text: 'Click ao lado para falar conosco', onclick: openAccordion },
        { menu: 'general', name: 'Condições gerais', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Comentários', dropbox: true, onclick: openAccordion },
        { menu: 'push', name: 'Notifiações e Push', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Avaliar App Urbanky', dropbox: true, onclick: openAccordion },
        { /*menu: 'teste',*/ name: 'Trabalhe com a gente', dropbox: true, onclick: openAccordion }
      ]
    },

    {
      title: 'Seja um parceiro Urbanky',
      spans: [
        { /*menu: 'teste',*/ name: 'Produtor', path: 'cadastro-empresa', text: 'Click ao lado', onclick: '' },
        { /*menu: 'teste',*/ name: 'Promoter', path: 'cadastro-empresa', text: 'Click ao lado', onclick: '' },
        { /*menu: 'teste',*/ name: 'Influencer', path: 'cadastro-empresa', text: 'Click ao lado', onclick: '' }
      ]
    },

    {
      spans: [{ /*menu: 'teste',*/ name: 'Sair', onclick: exit }],
      footer: `
        <p>
          Razão Social: Urbanky Funtech S/A
          CNPJ: 9999.9999/0001-99
          End: Av. Franklin Roosevelt 115, 4° andar. Centro. Rio de Janeiro. RJ
        </p>

        <p>Último acesso foi em data 00/00/00 - às 00:00 h host local.</p>
        <p>Versão .0.0.1. ex:</p>
      `
    }
  ],

  forms: [
    {
      formClass: 'login',
      fields: [
        { name: 'user', label: '*Usuário' },
        { name: 'password', label: '*Senha' }
      ]
    },

    {
      formClass: 'register',
      terms: true,
      fields: [
        { name: 'name', label: '*Nome Completo', example: 'Nome e Sobrenome' },
        { name: 'socialName', label: 'Nome Social', example: 'Como gostaria de ser chamad(o)/(a)' },
        { name: 'cpf', label: '*CPF', example: '000.000.000-00', maxLength: 14 },
        { name: 'phone', label: '*Celular', example: '(00) 00000-0000', maxLength: 15 },
        { name: 'email', label: '*E-mail', example: 'email@host.com' },
        { name: 'cep', label: 'CEP', example: '00.000-000', maxLength: 10 },
        { name: 'street', label: 'Endereço', example: 'Rua, Av, Travessa...' },
        { name: 'number', label: 'Número', example: '0000' },
        { name: 'neighborhood', label: 'Bairro', example: 'Bairro' },
        { name: 'complement', label: 'Complemento', example: 'Vila, Distrito, Lote, Casa, Ap...' },
        { name: 'city', label: 'Cidade', example: 'Cidade' },
        { name: 'uf', label: 'UF', example: 'Sigla do Estado', maxLength: 2 },
        { name: 'password', label: '*Senha', example: 'Crie sua senha' },
        { name: 'confirmPassword', label: '*Confirmar senha', example: 'Repita a senha que você criou' }
      ]
    },
  ],

  icons: [
    { name: 'accessibility', menu: 'menu-accessibility', onclick: openMenu },
    { name: 'cart', icon: 'shopping_cart', onclick: goToShoppingCart },
    { name: 'account', icon: 'account_circle', menu: 'menu-account', onclick: openMenu },
    { name: 'toogle', icon: 'menu', menu: 'menu.toogle', onclick: openMenu }
  ]
}

export const accountMenu = {
  // minha conta
  personalDada: {
    Name: `
      <div class="user-name">
        <h4>Nome: </h4>
        <p>${useUserData().full_name}</p>
      </div>
    `,

    cpf: `
      <div class="user-name">
        <h4>CPF: </h4>
        <p>
          ${useUserData().cpf?.replace(/\D/g, '')
                              ?.replace(/(\d{3})(\d)/, '$1.$2')
                              ?.replace(/(\d{3})(\d)/, '$1.$2')
                              ?.replace(/(\d{3})(\d{1,2})$/, '$1-$2')}
        </p>
      </div>
    `,

    // phone: `
    //   <div class="user-name">
    //     <h4>Telefone: </h4>
    //     <p>
    //       ${useUserData().phone?.replace(/\D/g, '')
    //                            ?.replace(/(\d{2})(\d)/, '($1) $2')
    //                            ?.replace(/(\d{5})(\d)/, '$1-$2')}
    //     </p>
    //   </div>
    // `,

    email: `
      <div class="user-name">
        <h4>E-mail: </h4>
        <p>${useUserData().email}</p>
      </div>
    `
  },

  // pagamentos
  payment: {
    text: `
      <p>
        A Urbanky permanece na vanguarda dos métodos de pagamento, buscando constantemente maneiras de melhorar a 
        experiência do cliente. Por meio de uma abordagem inovadora, agora estamos expandindo nossas opções de 
        pagamento para incluir cartão de crédito e PIX, oferecendo uma maior conveniência aos nossos clientes.
      </p>
    `,
  },

  // portabilidade
  openfinance: {
    text: `
      <p>
        O Open Finance oferecido pela Urbanky representa uma revolução na forma como lidamos com nossas finanças. Ao 
        possibilitar a integração e o compartilhamento seguro de dados financeiros entre diferentes instituições, o 
        Open Finance permite aos usuários acessar uma variedade de serviços e produtos financeiros de forma mais 
        opções de produtos financeiros e uma experiência financeira mais eficiente e adaptável às necessidades 
        individuais de cada usuário.
      </p>
    `,
  },

  // seguros
  phone: {
    text: `
      <p>
        O seguro de celular da Urbanky é uma garantia de tranquilidade em um mundo cada vez mais conectado. Com 
        cobertura abrangente para uma ampla gama de situações, desde danos acidentais até roubo ou furto qualificado, 
        o seguro oferece aos usuários a segurança de que seus dispositivos estarão protegidos em qualquer 
        circunstância. Além disso, com processos simplificados e atendimento ágil, a Urbanky assegura uma experiência 
        tranquila em caso de necessidade de acionamento do seguro, proporcionando aos clientes a confiança para 
        desfrutar plenamente de seus dispositivos móveis sem preocupações.
      </p>
    `,
  },

  purse: {
    text: `
      <p>
        O seguro de bolsa oferecido pela Urbanky é uma medida de proteção essencial para quem busca tranquilidade e 
        segurança no dia do evento. Com uma cobertura abrangente que inclui desde danos acidentais até situações de 
        roubo ou furto, o seguro proporciona aos clientes a certeza de que seus pertences estão protegidos em qualquer 
        circunstância. Além disso, com processos simplificados de contratação e acionamento do seguro, a Urbanky 
        garante uma experiência sem complicações, permitindo que os usuários aproveitem ao máximo suas atividades 
        diárias sem preocupações com imprevistos que possam afetar seus pertences pessoais.
      </p>
    `,
  },

  staff: {
    text: `
      <p>
        O seguro de pessoal oferecido pela Urbanky é uma solução abrangente e confiável para proteger os clientes em 
        diversas situações do cotidiano. Com cobertura para acidentes pessoais, invalidez temporária ou permanente e 
        até mesmo para despesas médicas, o seguro proporciona uma rede de segurança financeira em momentos de 
        imprevistos. Além disso, a facilidade de contratação e as opções personalizadas de cobertura tornam o seguro 
        de pessoal da Urbanky uma escolha acessível e adaptável às necessidades individuais de cada cliente, 
        garantindo tranquilidade e proteção para si e para seus entes queridos.
      </p>
    `,
  },

  life: {
    text: `
      <p>
        O seguro de vida oferecido pela Urbanky é uma importante garantia para o futuro financeiro e bem-estar dos 
        segurados e de seus beneficiários. Com cobertura abrangente, que inclui indenização por morte, invalidez 
        permanente total ou parcial por acidente, e assistência funeral, o seguro proporciona tranquilidade e 
        segurança em momentos difíceis. Além disso, a flexibilidade de planos e coberturas personalizadas permite que 
        os clientes escolham a opção que melhor se adapta às suas necessidades e orçamento. Com o seguro de vida da 
        Urbanky, os segurados têm a certeza de que seus entes queridos estarão protegidos financeiramente em caso de 
        imprevistos, garantindo assim maior tranquilidade e qualidade de vida.
      </p>
    `,
  },

  auto: {
    text: `
      <p>
        O seguro de carro e moto oferecido pela Urbanky é uma solução completa para proteger os veículos dos clientes 
        contra uma  ampla gama de eventualidades. Com coberturas abrangentes que incluem desde danos por colisão até 
        roubo e furto, os segurados têm a garantia de uma proteção abrangente para seus meios de transporte. 
        Além disso, o seguro oferece assistência 24 horas em casos de emergência, como pane mecânica ou acidentes, 
        garantindo que os clientes estejam sempre amparados. Com opções personalizáveis de cobertura e planos 
        flexíveis, os seguros de carro e moto da Urbanky proporcionam tranquilidade e segurança para os proprietários, 
        permitindo que desfrutem de suas jornadas sem preocupações com imprevistos.
      </p>
    `,
  },

  // comunicação
  cancellationAdvance: {
    text: `
      <p>
        Para cancelar ou adiantar um serviço, é fundamental entrar em contato com nosso Serviço de Atendimento ao 
        Cliente (SAC). Nossa equipe está disponível para auxiliar e orientar os clientes em todas as etapas do 
        processo. Ao entrar em contato conosco, você terá acesso a assistência especializada para entender os 
        procedimentos necessários e garantir que suas solicitações sejam tratadas de maneira rápida e eficiente. 
        Estamos comprometidos em oferecer um atendimento de qualidade, sempre buscando a satisfação e o bem-estar de 
        nossos clientes. Entre em contato conosco hoje mesmo para obter mais informações e realizar qualquer alteração 
        em seus serviços.
      </p>
    `,
  },

  push: {
    text: `
      <p>
        É uma funcionalidade essencial que permite o envio automatizado de atualizações, configurações e políticas 
        diretamente para os dispositivos dos clientes. Essas configurações podem abranger desde ajustes de segurança 
        até personalizações de aplicativos, garantindo que os usuários estejam sempre atualizados com as últimas 
        políticas e padrões da instituição financeira. Com o push de configurações, o UrBanky assegura uma experiência 
        consistente e segura para seus clientes, mantendo-os informados e protegidos em tempo real.
      </p>
    `,
  },

  // configurações
  safety: {
    text: `
      <p>
        Seu recurso centralizado para todas as suas necessidades de suporte e assistência. Seja qual for a sua 
        consulta, estamos aqui para ajudar. Nossa equipe dedicada de atendimento ao cliente está pronta para oferecer 
        suporte personalizado e solucionar quaisquer dúvidas ou problemas que você possa ter. Entre em contato conosco 
        a qualquer momento para obter assistência rápida e eficaz, garantindo uma experiência tranquila e satisfatória 
        com nossos serviços. Estamos aqui para você, prontos para oferecer orientação e suporte excepcionais sempre 
        que precisar.
      </p>

      <p>
        Se você tiver alguma dúvida ou precisar de informações adicionais sobre os serviços oferecidos pela Urbanky, 
        recomendamos acessar nossa Central de Dúvidas, onde você pode encontrar respostas para as perguntas mais 
        frequentes.
      </p>
    `,
  },

  privacy: {
    text: `
      <p>

      </p>
    `,
  },

  termsConditions: {
    text: `
      <p>
        As Condições Gerais de Uso da Urbanky delineiam os termos e condições que regem a utilização de nossos 
        serviços e plataformas. Ao utilizar nossos serviços, você concorda em cumprir todas as disposições contidas 
        nessas condições, garantindo uma experiência segura e transparente para todos os nossos usuários. Estas 
        condições abrangem uma variedade de aspectos, desde responsabilidades do usuário até direitos e limitações da 
        plataforma. É essencial revisar e compreender completamente as Condições Gerais de Uso para garantir uma 
        interação positiva e eficaz com a Urbanky.
      </p>

      <a target="_blank">https://www.linkedin.com/company/urbanky-com-vc</a>
    `,
  },

  biometric: {
    text: `
      <p>
        A segurança biométrica é uma prioridade na Urbanky, onde utilizamos tecnologias avançadas para garantir a 
        proteção dos dados e transações dos nossos clientes. Através da autenticação biométrica, como reconhecimento 
        facial ou de impressão digital, oferecemos uma camada adicional de segurança, garantindo que apenas o titular 
        da conta tenha acesso às suas informações financeiras. Essa abordagem não apenas simplifica o processo de 
        autenticação, mas também oferece tranquilidade aos nossos clientes, protegendo-os contra possíveis ameaças 
        cibernéticas e fraudes. Na Urbanky, estamos comprometidos em oferecer uma experiência bancária segura e sem 
        complicações, utilizando as mais recentes tecnologias de segurança biométrica.
      </p>

      <a target="_blank">https://www.linkedin.com/company/urbanky-com-vc</a>
    `,
  },

  u_token: {
    text: `
      <p>
        Ferramenta essencial na missão da Urbanky de garantir a segurança e proteção dos dados dos nossos clientes. 
        Utilizando técnicas avançadas de criptografia e tokenização, o U-TOKEN permite a proteção eficaz de 
        informações sensíveis, como números de cartão de crédito e dados pessoais. Ao substituir esses dados por 
        tokens únicos e irreversíveis, garantimos que as informações dos clientes estejam seguras em todas as 
        transações e interações online. Com o U-TOKEN, os clientes da Urbanky podem desfrutar de uma experiência 
        bancária tranquila e segura, com a confiança de que suas informações estão protegidas contra ameaças 
        cibernéticas.
      </p>
    `,
  },

  cashless: {
    text: `
      <p>
        As soluções cashless oferecidas pela Urbanky representam uma revolução na forma como lidamos com transações 
        financeiras. Ao eliminar a necessidade de dinheiro físico, essas soluções proporcionam conveniência, segurança 
        e eficiência para consumidores e empresas. Com a tecnologia cashless, os clientes podem realizar pagamentos de 
        forma rápida e segura usando seus smartphones, cartões de crédito ou outros dispositivos eletrônicos, sem 
        precisar lidar com dinheiro em espécie. Além disso, as empresas podem reduzir custos operacionais, melhorar a 
        precisão do controle financeiro e oferecer uma experiência de compra mais fluida e moderna aos seus clientes. 
        Com as soluções cashless da Urbanky, estamos impulsionando a transformação digital e criando um futuro 
        financeiro mais acessível e eficiente para todos.
      </p>
    `,
  },

  // marketplace
  shop: {
    text: `
      <p>
        A loja virtual da Urbanky oferece uma série de benefícios e vantagens para os clientes. Com uma interface 
        intuitiva e amigável, os usuários têm acesso a uma ampla variedade de ingressos para eventos culturais, 
        esportivos e de entretenimento, tudo em um único lugar. Além da conveniência de poder comprar ingressos sem 
        sair de casa, os clientes também se beneficiam de promoções exclusivas, descontos especiais e pré-vendas 
        antecipadas. A plataforma Urbanky proporciona uma experiência de compra segura e transparente, com opções de 
        pagamento flexíveis e suporte ao cliente dedicado. Comprometida em oferecer o melhor serviço, a loja virtual 
        da Urbanky se destaca como uma opção ideal para quem busca praticidade, segurança e qualidade na compra de 
        ingressos para eventos.
      </p>
    `,
  },

  // urbanky add
  add: {
    text: `
      <p>
        A Urbanky oferece uma oportunidade única para empresas e marcas alcançarem um público engajado e diversificado 
        por meio de seus serviços de publicidade. Com nossa plataforma abrangente e alcance significativo, 
        proporcionamos uma vitrine poderosa para promover seus produtos e serviços de forma eficaz. Seja por meio de 
        anúncios em nossa plataforma digital, parcerias estratégicas ou outras formas de colaboração, estamos 
        comprometidos em ajudar sua marca a atingir seus objetivos de marketing e expandir sua presença no mercado. 
        Entre em contato conosco hoje mesmo e descubra como podemos ajudá-lo a destacar sua marca na Urbanky.
      </p>
    `,
  },

  // geral
  help: {
    text: `
      <p>
        Seu recurso centralizado para todas as suas necessidades de suporte e assistência. Seja qual for a sua 
        consulta, estamos aqui para ajudar. Nossa equipe dedicada de atendimento ao cliente está pronta para oferecer 
        suporte personalizado e solucionar quaisquer dúvidas ou problemas que você possa ter. Entre em contato conosco 
        a qualquer momento para obter assistência rápida e eficaz, garantindo uma experiência tranquila e satisfatória 
        com nossos serviços. Estamos aqui para você, prontos para oferecer orientação e suporte excepcionais sempre 
        que precisar.
      </p>

      <p>
        Se você tiver alguma dúvida ou precisar de informações adicionais sobre os serviços oferecidos pela Urbanky, 
        recomendamos acessar nossa Central de Dúvidas, onde você pode encontrar respostas para as perguntas mais 
        frequentes.
      </p>
    `,
  },

  faq: {
    text: `
      <p>
        Nossa seção de Perguntas Frequentes (FAQ) abrange uma variedade de tópicos, desde informações sobre produtos 
        até questões técnicas e procedimentos de uso. Explore nossa FAQ para obter respostas rápidas e detalhadas, e 
        se ainda precisar de assistência, não hesite em entrar em contato conosco através dos nossos canais de 
        atendimento ao cliente. Estamos aqui para ajudar a tornar sua experiência com a Urbanky a mais agradável e 
        livre de preocupações possível.
      </p>
    `,
  },

  general: {
    text: `
      <p>
        As Condições Gerais de Uso da Urbanky delineiam os termos e condições que regem a utilização de nossos 
        serviços e plataformas. Ao utilizar nossos serviços, você concorda em cumprir todas as disposições contidas 
        nessas condições, garantindo uma experiência segura e transparente para todos os nossos usuários. Estas 
        condições abrangem uma variedade de aspectos, desde responsabilidades do usuário até direitos e limitações da 
        plataforma. É essencial revisar e compreender completamente as Condições Gerais de Uso para garantir uma 
        interação positiva e eficaz com a Urbanky.
        <br /><br />
        <a href="https://www.linkedin.com/company/urbanky-com-vc" target="_blank">linkedin.com</a>
      </p>
    `,
  },

  push: {
    text: `
      <p>
        O push de configurações é uma funcionalidade essencial que permite o envio automatizado de atualizações, 
        configurações e políticas diretamente para os dispositivos dos clientes. Essas configurações podem abranger 
        desde ajustes de segurança até personalizações de aplicativos, garantindo que os usuários estejam sempre 
        atualizados com as últimas políticas e padrões da instituição financeira. Com o push de configurações, o 
        UrBanky assegura uma experiência consistente e segura para seus clientes, mantendo-os informados e protegidos 
        em tempo real.
      </p>

      <a target="_blank">https://www.linkedin.com/company/urbanky-com-vc</a>
    `,
  },
}