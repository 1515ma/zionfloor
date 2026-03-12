export const WHATSAPP_NUMBER = '5500000000000'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export function whatsappLink(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

const defaultColors = [
  { name: 'Preto', hex: '#1a1a1a' },
  { name: 'Verde', hex: '#16a34a' },
  { name: 'Azul', hex: '#2563eb' },
  { name: 'Amarelo', hex: '#eab308' },
  { name: 'Terra-cota', hex: '#c2410c' },
  { name: 'Laranja', hex: '#ea580c' },
  { name: 'Cinza', hex: '#6b7280' },
]

export const products = [
  {
    slug: 'piso-1x1',
    name: 'Piso 1×1 Metro',
    shortDesc: 'Placa de borracha reciclada 1×1m, ideal para academias e áreas de alto impacto.',
    description: 'Piso de borracha reciclada de alta performance no formato 1×1 metro. Ideal para academias, centros esportivos e áreas de alto tráfego. Oferece alta absorção de impacto, instalação rápida e grande durabilidade. Cada placa cobre exatamente 1m², facilitando o cálculo de material e eliminando desperdícios.',
    longDescription: 'O Piso 1×1 Metro da ZION Floor é a escolha preferida de academias, centros de crossfit e espaços de treinamento funcional em todo o Brasil. Fabricado com 100% de borracha reciclada de pneus, garante máxima absorção de impacto para proteger tanto os equipamentos quanto os praticantes de atividades físicas. Sua superfície antiderrapante oferece segurança adicional mesmo em ambientes úmidos. O formato de 1 metro quadrado permite coberturas rápidas de grandes áreas, reduzindo o tempo de instalação e os custos de mão de obra.',
    features: ['Ideal para academias e crossfit', 'Alta absorção de impacto', 'Instalação rápida sem cola', 'Grande durabilidade', 'Superfície antiderrapante', 'Protege o contrapiso', 'Reduz ruído e vibração', 'Resistente a equipamentos pesados'],
    specs: { dimension: '1000 × 1000 mm', density: '600–900 kg/m³', temperature: '-20°C a +80°C', certifications: 'Laudo de absorção de impacto' },
    applications: ['Academias de musculação', 'Centros de crossfit', 'Áreas de peso livre', 'Salas de treinamento funcional', 'Estúdios de lutas'],
    thicknesses: ['15mm', '20mm', '25mm', '30mm', '40mm'],
    colors: defaultColors,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    slug: 'piso-50x50',
    name: 'Piso 50×50',
    shortDesc: 'Placa modular 50×50cm, perfeita para áreas menores com instalação versátil.',
    description: 'Piso modular de borracha reciclada no formato 50×50cm. Perfeito para áreas menores que exigem versatilidade. Fácil instalação e manutenção com encaixe preciso entre placas.',
    longDescription: 'O Piso 50×50 da ZION Floor é a solução modular ideal para quem busca versatilidade e praticidade. Seu tamanho compacto permite instalação em espaços irregulares, cantos e áreas que exigem maior precisão de corte. Perfeito para home gyms, estúdios de pilates e espaços comerciais menores. A facilidade de manuseio torna a instalação acessível até mesmo para o próprio cliente, sem necessidade de mão de obra especializada.',
    features: ['Ideal para áreas menores', 'Modular e versátil', 'Fácil instalação e manuseio', 'Alta resistência mecânica', 'Fácil substituição individual', 'Encaixe preciso entre placas', 'Leve para transporte', 'Corte facilitado'],
    specs: { dimension: '500 × 500 mm', density: '600–900 kg/m³', temperature: '-20°C a +80°C', certifications: 'Laudo de absorção de impacto' },
    applications: ['Home gyms', 'Estúdios de pilates', 'Salas multiuso', 'Espaços comerciais', 'Garagens'],
    thicknesses: ['15mm', '20mm', '25mm', '30mm', '40mm'],
    colors: defaultColors,
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
  },
  {
    slug: 'piso-ossinho',
    name: 'Piso Ossinho',
    shortDesc: 'Sistema de encaixe prático, ideal para playgrounds e áreas infantis.',
    description: 'Piso de borracha reciclada com sistema de encaixe tipo ossinho. Ideal para playgrounds e áreas infantis, oferecendo máxima segurança contra quedas.',
    longDescription: 'O Piso Ossinho é o produto mais indicado para playgrounds, brinquedotecas e áreas infantis. Seu exclusivo sistema de encaixe tipo ossinho garante uma instalação firme e estável, sem necessidade de cola ou parafusos. Atende às normas de segurança para equipamentos de playground, oferecendo absorção de impacto adequada para proteger crianças contra quedas. Disponível em cores vibrantes, permite criar ambientes lúdicos e seguros.',
    features: ['Sistema de encaixe patenteado', 'Instalação sem cola', 'Ideal para playgrounds', 'Máxima segurança infantil', 'Absorção de impacto certificada', 'Cores vibrantes e lúdicas', 'Drenagem eficiente', 'Resistente a intempéries'],
    specs: { dimension: 'Formato ossinho modular', density: '600–900 kg/m³', temperature: '-20°C a +80°C', certifications: 'Atende normas ABNT de playground' },
    applications: ['Playgrounds', 'Brinquedotecas', 'Áreas infantis em condomínios', 'Creches e escolas', 'Parques públicos'],
    thicknesses: ['20mm', '25mm'],
    colors: defaultColors,
    image: 'https://images.unsplash.com/photo-1564429238961-bf8f8be6a793?w=800&q=80',
  },
  {
    slug: 'rampas-acabamento',
    name: 'Rampas de Acabamento',
    shortDesc: 'Acabamento profissional com transição suave entre piso e solo.',
    description: 'Rampas de acabamento em borracha reciclada para transição profissional entre o piso e o solo. Garantem segurança nas bordas e acabamento impecável.',
    longDescription: 'As Rampas de Acabamento da ZION Floor são o toque final para uma instalação profissional e segura. Projetadas para criar uma transição suave entre o piso de borracha e o contrapiso, eliminam desníveis perigosos que podem causar tropeços. Compatíveis com todas as espessuras e modelos de pisos ZION Floor, são indispensáveis para garantir acessibilidade e um visual limpo e acabado.',
    features: ['Acabamento profissional', 'Segurança nas bordas', 'Transição suave e acessível', 'Compatível com todos os pisos ZION', 'Evita tropeços', 'Visual limpo e moderno', 'Fácil instalação', 'Várias espessuras disponíveis'],
    specs: { dimension: 'Sob medida por espessura', density: '600–900 kg/m³', temperature: '-20°C a +80°C', certifications: 'Acessibilidade NBR 9050' },
    applications: ['Bordas de academias', 'Entradas de playgrounds', 'Transições em condomínios', 'Áreas de acessibilidade', 'Acabamento de quadras'],
    thicknesses: [],
    colors: defaultColors,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
  },
]

export const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', alt: 'Academia equipada com piso ZION', category: 'Academias' },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80', alt: 'Área de crossfit com piso de borracha', category: 'Academias' },
  { src: 'https://images.unsplash.com/photo-1564429238961-bf8f8be6a793?w=800&q=80', alt: 'Playground infantil seguro', category: 'Playgrounds' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80', alt: 'Área esportiva profissional', category: 'Áreas Esportivas' },
  { src: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80', alt: 'Condomínio com área de lazer', category: 'Condomínios' },
  { src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80', alt: 'Equipamentos sobre piso de borracha', category: 'Academias' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', alt: 'Espaço fitness completo', category: 'Academias' },
  { src: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?w=800&q=80', alt: 'Playground colorido com piso seguro', category: 'Playgrounds' },
]

export const segments = [
  { icon: '🏋️', label: 'Academias', desc: 'Pisos resistentes a equipamentos pesados e alto tráfego diário.' },
  { icon: '🛝', label: 'Playgrounds', desc: 'Segurança contra quedas com absorção de impacto certificada.' },
  { icon: '🏢', label: 'Condomínios', desc: 'Áreas de lazer elegantes e duráveis para moradores.' },
  { icon: '🏫', label: 'Escolas', desc: 'Ambientes seguros para atividades lúdicas e esportivas.' },
  { icon: '⚽', label: 'Centros Esportivos', desc: 'Performance e proteção para atletas de todas as modalidades.' },
  { icon: '🌳', label: 'Áreas Externas', desc: 'Resistência a intempéries, sol e chuva sem deterioração.' },
  { icon: '🏠', label: 'Home Gym', desc: 'Transforme sua garagem ou espaço em uma academia profissional.' },
  { icon: '🏥', label: 'Clínicas', desc: 'Pisos seguros e confortáveis para reabilitação e fisioterapia.' },
]

export const differentials = [
  { icon: '♻️', title: 'Material Reciclado', desc: 'Fabricado 100% com borracha reciclada de pneus, contribuindo para a economia circular e reduzindo o impacto ambiental.' },
  { icon: '💪', title: 'Alta Resistência', desc: 'Suporta alto tráfego e cargas pesadas sem deformação. Testado para uso contínuo em ambientes comerciais e industriais.' },
  { icon: '🛡️', title: 'Absorção de Impacto', desc: 'Protege articulações e reduz lesões em atividades físicas. Absorve quedas de equipamentos sem danos ao contrapiso.' },
  { icon: '🔧', title: 'Fácil Instalação', desc: 'Sistema modular que permite instalação rápida e sem obras. Não requer cola na maioria das aplicações.' },
  { icon: '✨', title: 'Baixa Manutenção', desc: 'Limpeza simples com água e sabão neutro. Não acumula fungos, bactérias ou odores desagradáveis.' },
  { icon: '⏱️', title: 'Grande Durabilidade', desc: 'Vida útil de mais de 10 anos mesmo em ambientes de uso intenso. Garantia de qualidade ZION Floor.' },
  { icon: '🔇', title: 'Isolamento Acústico', desc: 'Reduz significativamente ruídos e vibrações, ideal para ambientes em andares superiores ou áreas residenciais.' },
  { icon: '🌧️', title: 'Resistente a Intempéries', desc: 'Não desbota com sol, não absorve água e resiste a variações de temperatura extremas.' },
]

export const faqItems = [
  {
    question: 'Qual a durabilidade dos pisos ZION Floor?',
    answer: 'Nossos pisos possuem vida útil superior a 10 anos, mesmo em ambientes de uso intenso como academias e centros esportivos. A borracha reciclada de alta densidade mantém suas propriedades de absorção de impacto e resistência mecânica ao longo do tempo.',
  },
  {
    question: 'Como é feita a instalação dos pisos?',
    answer: 'A instalação é simples e rápida. Na maioria dos casos, as placas são colocadas diretamente sobre o contrapiso limpo e nivelado, sem necessidade de cola. Para áreas externas ou de alto tráfego, recomendamos o uso de adesivo específico. Uma equipe pode instalar até 100m² por dia.',
  },
  {
    question: 'Os pisos são realmente feitos de material reciclado?',
    answer: 'Sim! 100% da matéria-prima dos nossos pisos vem da reciclagem de pneus inservíveis. Cada metro quadrado de piso ZION Floor evita que aproximadamente 5 pneus sejam descartados de forma inadequada no meio ambiente.',
  },
  {
    question: 'Qual espessura devo escolher para minha academia?',
    answer: 'Para áreas de musculação e peso livre, recomendamos espessuras de 20mm a 40mm. Para áreas de cardio e alongamento, 15mm é suficiente. Para crossfit com queda de barras olímpicas, ideal é 30mm ou 40mm. Nossos especialistas podem orientar a melhor escolha para seu projeto.',
  },
  {
    question: 'Posso instalar em áreas externas?',
    answer: 'Sim! Nossos pisos são resistentes a intempéries, não absorvem água e não desbotam com exposição solar. São perfeitos para áreas externas como playgrounds ao ar livre, quadras poliesportivas e áreas de lazer em condomínios.',
  },
  {
    question: 'Como faço a limpeza e manutenção dos pisos?',
    answer: 'A manutenção é extremamente simples. Basta varrer regularmente e fazer a limpeza com água e sabão neutro. Não use solventes ou produtos químicos agressivos. Os pisos não acumulam fungos, bactérias ou ácaros.',
  },
  {
    question: 'Vocês fazem entrega para todo o Brasil?',
    answer: 'Sim, realizamos entregas para todo o território nacional. O frete é calculado de acordo com o volume e a localidade. Solicite um orçamento via WhatsApp e informaremos o prazo e custo de entrega para sua região.',
  },
  {
    question: 'Qual o prazo de entrega?',
    answer: 'Para cores e espessuras em estoque, o prazo de produção é de 5 a 10 dias úteis, mais o tempo de transporte. Para pedidos especiais ou grandes volumes, o prazo pode variar. Consulte nossos especialistas para um prazo personalizado.',
  },
  {
    question: 'Os pisos possuem garantia?',
    answer: 'Oferecemos garantia contra defeitos de fabricação. Nossos pisos passam por rigoroso controle de qualidade e possuem laudos de absorção de impacto e resistência mecânica. Entre em contato para detalhes completos da garantia.',
  },
  {
    question: 'É possível personalizar cores e formatos?',
    answer: 'Sim! Além das 7 cores padrão disponíveis, podemos produzir combinações especiais para projetos com identidade visual personalizada. Consulte nosso time sobre cores customizadas, quantidades mínimas e prazos.',
  },
]

export const testimonials = [
  { name: 'Carlos Mendes', role: 'Proprietário — CrossFit Arena', text: 'Instalamos o piso ZION Floor em toda a box e a diferença foi imediata. Absorção de impacto perfeita e nossos alunos adoraram. Recomendo demais!' },
  { name: 'Ana Paula Silva', role: 'Administradora — Condomínio Parque Verde', text: 'O playground do condomínio ficou incrível! As crianças brincam com segurança e o piso resiste a sol e chuva sem nenhum problema.' },
  { name: 'Roberto Lima', role: 'Arquiteto — Studio RL', text: 'Sempre especifico ZION Floor nos meus projetos de academias e áreas esportivas. A qualidade é consistente e o atendimento é excepcional.' },
  { name: 'Fernanda Costa', role: 'Diretora — Escola Semente', text: 'A segurança dos nossos alunos é prioridade. Com o Piso Ossinho da ZION Floor, temos tranquilidade de saber que a área de recreação está protegida.' },
]

export const processSteps = [
  { step: '01', title: 'Contato', desc: 'Entre em contato pelo WhatsApp ou formulário com as informações do seu projeto.' },
  { step: '02', title: 'Consultoria', desc: 'Nossos especialistas analisam seu espaço e recomendam a melhor solução.' },
  { step: '03', title: 'Orçamento', desc: 'Você recebe um orçamento detalhado com produtos, quantidades e valores.' },
  { step: '04', title: 'Entrega & Instalação', desc: 'Fabricamos, entregamos e, se necessário, orientamos a instalação completa.' },
]
