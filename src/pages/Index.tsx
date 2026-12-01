import { useEffect, useRef } from 'react'

export default function Index() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // TROQUE O NÚMERO DO WHATSAPP AQUI
    const WHATSAPP_NUMBER = '5548991929001'
    const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`

    interface Produto {
      sku: string
      marca: string
      nome: string
      categoria: string
      preco: number
      precoCheio: number | null
      pronta: boolean
      ultimas: boolean
    }

    const PRODUTOS: Produto[] = [
      {
        sku: '94661',
        marca: 'O Boticário',
        nome: 'Kit Presente Natal Magnific Rouge Camélia (2 itens)',
        categoria: 'Kits',
        preco: 159.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '94663',
        marca: 'Eudora',
        nome: 'Kit Presente Natal Niina Secrets Make (3 itens)',
        categoria: 'Kits',
        preco: 144.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '94667',
        marca: 'Eudora',
        nome: 'Kit Presente Natal Kiss Me Cabernet (2 itens)',
        categoria: 'Kits',
        preco: 119.9,
        precoCheio: null,
        pronta: true,
        ultimas: true,
      },
      {
        sku: '94670',
        marca: 'Eudora',
        nome: 'Kit Presente Natal Impression For Man (2 itens)',
        categoria: 'Kits',
        preco: 79.9,
        precoCheio: null,
        pronta: true,
        ultimas: true,
      },
      {
        sku: '98407',
        marca: 'Instance',
        nome: 'Combo Instance Pitaya Natal 2026',
        categoria: 'Kits',
        preco: 99.9,
        precoCheio: 134.98,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '97360',
        marca: 'Instance',
        nome: 'Combo Instance Maracujá Natal 2026',
        categoria: 'Kits',
        preco: 99.9,
        precoCheio: 134.98,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '97362',
        marca: 'Instance',
        nome: 'Combo Instance Frutas Vermelhas Natal 2026',
        categoria: 'Kits',
        preco: 44.9,
        precoCheio: 47.98,
        pronta: true,
        ultimas: true,
      },
      {
        sku: '94136',
        marca: 'Her Code',
        nome: 'Kit Presente Natal Her Code (2 itens) 2026',
        categoria: 'Kits',
        preco: 299.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '94142',
        marca: 'Liz',
        nome: 'Kit Presente Natal Liz (3 itens)',
        categoria: 'Kits',
        preco: 219.9,
        precoCheio: null,
        pronta: false,
        ultimas: true,
      },
      {
        sku: '97365',
        marca: 'La Victorie',
        nome: 'Combo La Victorie Intense Natal 2026',
        categoria: 'Kits',
        preco: 279.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '86902',
        marca: 'Eudora',
        nome: 'Eudora Noir Eau de Parfum 75ml',
        categoria: 'Feminino',
        preco: 159.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '89642',
        marca: 'Eudora',
        nome: 'Eudora Absolu Eau de Parfum 75ml',
        categoria: 'Feminino',
        preco: 179.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '87014',
        marca: 'Eudora',
        nome: 'Eudora Rouge Eau de Parfum 75ml',
        categoria: 'Feminino',
        preco: 171.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '88716',
        marca: 'Eudora',
        nome: 'Eudora Magnific Pink Peônia Desodorante Colônia 75ml',
        categoria: 'Feminino',
        preco: 99.89,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87453',
        marca: 'Lyra',
        nome: 'Lyra Desodorante Colônia 75ml',
        categoria: 'Feminino',
        preco: 129.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87380',
        marca: 'Lyra',
        nome: 'Lyra Happy Desodorante Colônia 75ml',
        categoria: 'Feminino',
        preco: 144.89,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '59012',
        marca: 'Diva',
        nome: 'Diva Suprema Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 119.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '85899',
        marca: 'Eudora',
        nome: 'Eudora Pulse Intense Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 74.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '88748',
        marca: 'Kiss Me',
        nome: 'Kiss Me Again Desodorante Colônia 50ml',
        categoria: 'Feminino',
        preco: 74.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '57550',
        marca: 'Velvet',
        nome: 'Velvet Inspire Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 85.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '94060',
        marca: 'Velvet',
        nome: 'Eudora Velvet Divine Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 85.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87517',
        marca: 'Velvet',
        nome: 'Eudora Velvet Confident Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 104.89,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '89767',
        marca: 'Velvet',
        nome: 'Eudora Velvet Soul Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 79.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '53138',
        marca: 'Imensi',
        nome: 'Imensi Infinite Desodorante Colônia 100ml',
        categoria: 'Feminino',
        preco: 129.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '58845',
        marca: 'Club 6',
        nome: 'Club 6 Spotlight Desodorante Colônia 95ml',
        categoria: 'Masculino',
        preco: 119.89,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '87938',
        marca: 'Club 6',
        nome: 'Club 6 Prestige Eau de Parfum 95ml',
        categoria: 'Masculino',
        preco: 139.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87293',
        marca: 'Club 6',
        nome: 'Club 6 Desodorante Colônia 95ml',
        categoria: 'Masculino',
        preco: 124.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '49579',
        marca: 'Impression',
        nome: 'Impression In Black Eau de Parfum 100ml',
        categoria: 'Masculino',
        preco: 182.89,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '78620',
        marca: 'Pulse',
        nome: 'Pulse Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 69.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '58056',
        marca: 'Pulse',
        nome: 'Pulse Power Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 65.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '92219',
        marca: 'Volpe',
        nome: 'Volpe Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 144.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '57597',
        marca: 'Eudora H',
        nome: 'Eudora H Marine Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 79.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '94053',
        marca: 'Eudora H',
        nome: 'Eudora H Ready Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 99.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '50112',
        marca: 'Eudora H',
        nome: 'Eudora H Refresh Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 99.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '55366',
        marca: 'Arbo',
        nome: 'Arbo Atlântica Desodorante Colônia 100ml',
        categoria: 'Masculino',
        preco: 141.89,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '55764',
        marca: 'Siàge',
        nome: 'Kit Cronograma Capilar Acelerado Siàge Pro Cronology (3 itens)',
        categoria: 'Cabelos',
        preco: 89.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '53506',
        marca: 'Siàge',
        nome: 'Máscara Capilar Siàge Acelera o Crescimento 250g',
        categoria: 'Cabelos',
        preco: 49.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '49696',
        marca: 'Siàge',
        nome: 'Condicionador Siàge Acelera o Crescimento 200ml',
        categoria: 'Cabelos',
        preco: 39.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '49726',
        marca: 'Siàge',
        nome: 'Shampoo Siàge Acelera o Crescimento 250ml',
        categoria: 'Cabelos',
        preco: 39.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '55803',
        marca: 'Siàge',
        nome: 'Condicionador Siàge Resgate Imediato 200ml',
        categoria: 'Cabelos',
        preco: 52.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '49699',
        marca: 'Siàge',
        nome: 'Condicionador Siàge Liso Intenso 200ml',
        categoria: 'Cabelos',
        preco: 29.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '47176',
        marca: 'Siàge',
        nome: 'Condicionador Siàge Glow Expert 200ml',
        categoria: 'Cabelos',
        preco: 38.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '30302',
        marca: 'Siàge',
        nome: 'Condicionador Siàge Hidratação Micelar 200ml',
        categoria: 'Cabelos',
        preco: 52.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '88917',
        marca: 'Siàge',
        nome: 'Máscara de Blindagem Siàge Nutri Diamond 250g',
        categoria: 'Cabelos',
        preco: 62.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87559',
        marca: 'Siàge',
        nome: 'Máscara Capilar Siàge Volume Imediato 250g',
        categoria: 'Cabelos',
        preco: 62.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '53521',
        marca: 'Siàge',
        nome: 'Máscara Capilar Siàge Reconstrói os Fios 250g',
        categoria: 'Cabelos',
        preco: 62.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '94401',
        marca: 'Siàge',
        nome: 'Óleo Nutritivo Siàge Nutri Diamond 60ml',
        categoria: 'Cabelos',
        preco: 67.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87950',
        marca: 'Siàge',
        nome: 'Sérum Pró-Volume Siàge Volume Imediato 100ml',
        categoria: 'Cabelos',
        preco: 59.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '86875',
        marca: 'Siàge',
        nome: 'Supreme Oil Siàge Nutri Rosé 60ml',
        categoria: 'Cabelos',
        preco: 69.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '88641',
        marca: 'Siàge',
        nome: 'Óleo em Creme Siàge Nutri Acid Complex 30ml',
        categoria: 'Cabelos',
        preco: 25.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '58310',
        marca: 'Siàge',
        nome: 'Creme para Pentear Definição Siàge Pro Cronology Curvas 300ml',
        categoria: 'Cabelos',
        preco: 39.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '88918',
        marca: 'Siàge',
        nome: 'Bruma Impermeabilizante Siàge Nutri Diamond 100ml',
        categoria: 'Cabelos',
        preco: 69.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '82825',
        marca: 'Match',
        nome: 'Condicionador Hidratante Match Loiro Reparado 280ml',
        categoria: 'Cabelos',
        preco: 35.17,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '50207',
        marca: 'Malbec',
        nome: 'Tônico Capilar Malbec Club Antiqueda 100ml',
        categoria: 'Cabelos',
        preco: 69.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '52384',
        marca: 'Instance',
        nome: 'Instance Cereja e Amêndoas Creme Hidratante Desodorante Corporal 400ml',
        categoria: 'Corpo & Banho',
        preco: 44.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '47818',
        marca: 'Instance',
        nome: 'Desodorante Antitranspirante Aerossol Sem Cheiro Instance 150ml',
        categoria: 'Corpo & Banho',
        preco: 17.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '85369',
        marca: 'Instance',
        nome: 'Sabonete Vegetal em Barra Perfumado Instance Frutas Vermelhas 4x80g',
        categoria: 'Corpo & Banho',
        preco: 29.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '87127',
        marca: 'Instance',
        nome: 'Refil Creme Hidratante Desodorante Corporal Instance Frutas Vermelhas 350ml',
        categoria: 'Corpo & Banho',
        preco: 37.9,
        precoCheio: null,
        pronta: true,
        ultimas: false,
      },
      {
        sku: '87284',
        marca: 'Cuide-se Bem',
        nome: 'Body Splash Desodorante Colônia Cuide-se Bem Doçura na Pessegura 200ml',
        categoria: 'Corpo & Banho',
        preco: 75.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '52374',
        marca: 'Instance',
        nome: 'Kit Sabonetes em Barra Vegetal Perfumado Instance Karité 4x80g',
        categoria: 'Corpo & Banho',
        preco: 32.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51092',
        marca: 'Instance',
        nome: 'Refil Creme Hidratante Desodorante Corporal Instance Maracujá 350ml',
        categoria: 'Corpo & Banho',
        preco: 49.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87128',
        marca: 'Instance',
        nome: 'Creme Hidratante Desodorante Corporal Instance Frutas Vermelhas 180ml',
        categoria: 'Corpo & Banho',
        preco: 28.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87126',
        marca: 'Instance',
        nome: 'Creme Hidratante Desodorante Corporal Instance Frutas Vermelhas 400ml',
        categoria: 'Corpo & Banho',
        preco: 48.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '86225',
        marca: 'Instance',
        nome: 'Creme Hidratante Desodorante Corporal Instance Baunilha Intensa 400ml',
        categoria: 'Corpo & Banho',
        preco: 48.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '90984',
        marca: 'Instance',
        nome: 'Creme Desodorante Hidratante Corporal Instance Pink Pitaya 400ml',
        categoria: 'Corpo & Banho',
        preco: 44.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '59065',
        marca: 'Instance',
        nome: 'Creme Hidratante Desodorante Corporal Instance Rosa Absoluta 350ml',
        categoria: 'Corpo & Banho',
        preco: 49.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51088',
        marca: 'Instance',
        nome: 'Refil Creme Hidratante Desodorante Corporal Instance Karité 350ml',
        categoria: 'Corpo & Banho',
        preco: 49.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51087',
        marca: 'Instance',
        nome: 'Refil Creme Hidratante Desodorante Corporal Instance Frutas Vermelhas 350ml',
        categoria: 'Corpo & Banho',
        preco: 49.99,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87759',
        marca: 'Instance',
        nome: 'Body Splash Desodorante Colônia Instance Baunilha 200ml',
        categoria: 'Corpo & Banho',
        preco: 62.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '87767',
        marca: 'Instance',
        nome: 'Spray Perfumado Desodorante Colônia Instance Frutas Vermelhas 200ml',
        categoria: 'Corpo & Banho',
        preco: 62.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '89715',
        marca: 'Eudora',
        nome: 'Body Spray Desodorante Eudora Absolu 100ml',
        categoria: 'Corpo & Banho',
        preco: 41.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51276',
        marca: 'Make B.',
        nome: 'Base Líquida Make B. Glycolic TX Cor 230 30g',
        categoria: 'Maquiagem',
        preco: 86.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51280',
        marca: 'Make B.',
        nome: 'Base Líquida Make B. Glycolic TX Cor 220 30g',
        categoria: 'Maquiagem',
        preco: 86.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51274',
        marca: 'Make B.',
        nome: 'Base Líquida Make B. Glycolic TX Cor 270 30g',
        categoria: 'Maquiagem',
        preco: 86.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '51282',
        marca: 'Make B.',
        nome: 'Base Líquida Make B. Glycolic TX Cor 330 30g',
        categoria: 'Maquiagem',
        preco: 86.91,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '96599',
        marca: 'Niina Secrets',
        nome: 'Batom Glassy Lips Niina Secrets Flash On 2ml',
        categoria: 'Maquiagem',
        preco: 59.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '58138',
        marca: 'O Boticário',
        nome: 'Nécessaire Rosa Infantil O Boticário',
        categoria: 'Maquiagem',
        preco: 37.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '56526',
        marca: 'Neo Dermo',
        nome: 'Protetor Solar Facial Sem Cor Neo Dermo FPS 50 40g',
        categoria: 'Skincare',
        preco: 49.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
      {
        sku: '85845',
        marca: 'Niina Secrets',
        nome: 'Gel de Limpeza Eudora Niina Secrets Skin 300g',
        categoria: 'Skincare',
        preco: 69.9,
        precoCheio: null,
        pronta: false,
        ultimas: false,
      },
    ]

    // Estado em variáveis globais
    let categoriaAtiva = 'Todos'
    let disponibilidadeAtiva = 'Todos'
    let buscaAtiva = ''

    function formataPreco(n: number): string {
      return 'R$ ' + n.toFixed(2).replace('.', ',')
    }

    function normalizarTexto(txt: string): string {
      return txt
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
    }

    function escapeHtml(str: string): string {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
    }

    const containerGrade = document.getElementById('grade')
    const liveCounterEl = document.getElementById('live-counter')
    const btnLimparEl = document.getElementById('btn-limpar-filtros')
    const campoBuscaEl = document.getElementById('campo-busca') as HTMLInputElement | null

    function atualizarBotoesFiltro() {
      // Atualizar botões de disponibilidade
      document.querySelectorAll<HTMLButtonElement>('[data-filtro-disp]').forEach((btn) => {
        const val = btn.getAttribute('data-filtro-disp')
        const ativo = val === disponibilidadeAtiva
        btn.setAttribute('aria-pressed', ativo ? 'true' : 'false')
        if (ativo) {
          btn.className = 'pill-btn pill-btn-active'
        } else {
          btn.className = 'pill-btn pill-btn-inactive'
        }
      })

      // Atualizar botões de categoria
      document.querySelectorAll<HTMLButtonElement>('[data-filtro-cat]').forEach((btn) => {
        const val = btn.getAttribute('data-filtro-cat')
        const ativo = val === categoriaAtiva
        btn.setAttribute('aria-pressed', ativo ? 'true' : 'false')
        if (ativo) {
          btn.className = 'pill-btn pill-btn-active'
        } else {
          btn.className = 'pill-btn pill-btn-inactive'
        }
      })

      // Visibilidade do botão Limpar Filtros
      const temFiltroAtivo =
        buscaAtiva.trim() !== '' || disponibilidadeAtiva !== 'Todos' || categoriaAtiva !== 'Todos'

      if (btnLimparEl) {
        if (temFiltroAtivo) {
          btnLimparEl.style.display = 'inline-flex'
        } else {
          btnLimparEl.style.display = 'none'
        }
      }
    }

    function render() {
      if (!containerGrade) return

      // 1. Filtragem
      const buscaNorm = normalizarTexto(buscaAtiva.trim())

      const filtrados = PRODUTOS.filter((p) => {
        // Filtro de disponibilidade
        if (disponibilidadeAtiva === 'pronta' && !p.pronta) return false
        if (disponibilidadeAtiva === 'encomenda' && p.pronta) return false

        // Filtro de categoria
        if (categoriaAtiva !== 'Todos' && p.categoria !== categoriaAtiva) return false

        // Filtro de busca (nome e marca)
        if (buscaNorm !== '') {
          const nomeNorm = normalizarTexto(p.nome)
          const marcaNorm = normalizarTexto(p.marca)
          if (!nomeNorm.includes(buscaNorm) && !marcaNorm.includes(buscaNorm)) {
            return false
          }
        }

        return true
      })

      // 2. Ordenação padrão: primeiro todos os pronta entrega, depois sob encomenda;
      // dentro de cada grupo, do maior preço para o menor.
      filtrados.sort((a, b) => {
        if (a.pronta !== b.pronta) {
          return a.pronta ? -1 : 1
        }
        return b.preco - a.preco
      })

      // 3. Atualizar contador vivo
      if (liveCounterEl) {
        liveCounterEl.textContent = `Mostrando ${filtrados.length} de 79 produtos`
      }

      // 4. Atualizar visual dos botões
      atualizarBotoesFiltro()

      // 5. Montar HTML dos cards ou estado vazio
      if (filtrados.length === 0) {
        containerGrade.innerHTML = `
          <div class="empty-state-box">
            <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">🌸</div>
            <p style="font-family: Georgia, serif; font-size: 1.25rem; font-weight: 700; color: #A9707F; margin-bottom: 0.5rem;">
              Nenhum produto encontrado
            </p>
            <p style="color: #7A7A7A; font-size: 0.95rem; max-width: 420px; margin: 0 auto 1.25rem;">
              Tente buscar com outras palavras ou limpe os filtros para visualizar todo o catálogo.
            </p>
            <button type="button" id="btn-empty-reset" class="btn-primary" style="padding: 0.6rem 1.5rem; font-size: 0.9rem;">
              Limpar filtros
            </button>
          </div>
        `
        const btnResetInside = document.getElementById('btn-empty-reset')
        if (btnResetInside) {
          btnResetInside.addEventListener('click', () => {
            resetFiltros()
          })
        }
        return
      }

      const cardsHtml = filtrados
        .map((p) => {
          const precoFormatado = formataPreco(p.preco)
          const precoCheioHtml =
            p.precoCheio !== null
              ? `<div class="card-preco-cheio">${formataPreco(p.precoCheio)}</div>`
              : ''

          const seloDisp = p.pronta
            ? `<span class="badge-selo badge-pronta">PRONTA ENTREGA</span>`
            : `<span class="badge-selo badge-encomenda">SOB ENCOMENDA</span>`

          const seloUltimas = p.ultimas
            ? `<span class="badge-selo badge-ultimas">ÚLTIMAS UNIDADES</span>`
            : ''

          const mensagemWhats = p.pronta
            ? `Olá, Naiane! Quero o ${p.nome} por ${precoFormatado} (pronta entrega).`
            : `Olá, Naiane! Quero encomendar o ${p.nome} por ${precoFormatado}.`

          const linkWhats = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(mensagemWhats)}`
          const imgUrl = `https://sgi.e-boticario.com.br/Paginas/Imagens/Produtos/${p.sku}GG.jpg`

          return `
            <article class="produto-card">
              <div class="photo-container">
                <div class="badges-wrapper">
                  ${seloDisp}
                  ${seloUltimas}
                </div>
                <img
                  src="${imgUrl}"
                  alt="${escapeHtml(p.nome)}"
                  loading="lazy"
                  class="produto-img"
                  onerror="this.style.display='none'; if(this.nextElementSibling){ this.nextElementSibling.style.display='flex'; }"
                />
                <div class="img-fallback" style="display: none;">
                  <span class="fallback-marca">${escapeHtml(p.marca)}</span>
                  <span class="fallback-sub">Produto Original</span>
                </div>
              </div>
              <div class="card-info">
                <div class="card-marca">${escapeHtml(p.marca)}</div>
                <h3 class="card-nome" title="${escapeHtml(p.nome)}">${escapeHtml(p.nome)}</h3>
                <div class="card-precos">
                  ${precoCheioHtml}
                  <div class="card-preco-venda">${precoFormatado}</div>
                </div>
                <a
                  href="${linkWhats}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-card-whats"
                  aria-label="Pedir ${escapeHtml(p.nome)} no WhatsApp"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
                    <path d="M9 10a0.5 .5 0 0 0 1 0V9a0.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a0.5 .5 0 0 0 0 -1h-1a0.5 .5 0 0 0 0 1"/>
                  </svg>
                  <span>Pedir no WhatsApp</span>
                </a>
              </div>
            </article>
          `
        })
        .join('')

      containerGrade.innerHTML = cardsHtml
    }

    function resetFiltros() {
      categoriaAtiva = 'Todos'
      disponibilidadeAtiva = 'Todos'
      buscaAtiva = ''
      if (campoBuscaEl) {
        campoBuscaEl.value = ''
      }
      render()
    }

    // Eventos dos botões de disponibilidade
    document.querySelectorAll<HTMLButtonElement>('[data-filtro-disp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filtro-disp') || 'Todos'
        disponibilidadeAtiva = val
        render()
      })
    })

    // Eventos dos botões de categoria
    document.querySelectorAll<HTMLButtonElement>('[data-filtro-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filtro-cat') || 'Todos'
        categoriaAtiva = val
        render()
      })
    })

    // Evento de busca
    if (campoBuscaEl) {
      campoBuscaEl.addEventListener('input', (e) => {
        const target = e.target as HTMLInputElement
        buscaAtiva = target.value
        render()
      })
    }

    // Botão Limpar Filtros
    if (btnLimparEl) {
      btnLimparEl.addEventListener('click', () => {
        resetFiltros()
      })
    }

    // Scroll suave até #grade no botão hero
    const btnVerProdutos = document.getElementById('btn-ver-produtos')
    if (btnVerProdutos) {
      btnVerProdutos.addEventListener('click', (e) => {
        e.preventDefault()
        const el = document.getElementById('catalogo-section')
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    }

    // Render inicial
    render()
  }, [])

  return (
    <div ref={containerRef} className="catalogo-app">
      {/* 1. Cabeçalho sticky branco translúcido */}
      <header className="sticky-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-name">NAIANE SANTOS</span>
            <span className="brand-sub">Revendedora · Grupo Boticário</span>
          </div>
          <a
            href="https://wa.me/5548991929001"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-header-whats"
            aria-label="Falar com Naiane Santos no WhatsApp (abre em nova aba)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a0.5 .5 0 0 0 1 0V9a0.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a0.5 .5 0 0 0 0 -1h-1a0.5 .5 0 0 0 0 1" />
            </svg>
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </header>

      {/* 2. Hero com fundo linear-gradient */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-tag">ATENDIMENTO PERSONALIZADO · FLORIANÓPOLIS E REGIÃO</div>
          <h1 className="hero-title">BELEZA ORIGINAL, COM ATENDIMENTO DE VERDADE</h1>
          <p className="hero-subtitle">
            Perfumes, kits, cabelos e cuidados do Grupo Boticário, Eudora, Instance e O.U.I. Parte
            dos itens está comigo para pronta entrega — o resto eu encomendo para você.
          </p>
          <div className="hero-actions">
            <button type="button" id="btn-ver-produtos" className="btn-hero-primary">
              Ver produtos
            </button>
            <a
              href="https://wa.me/5548991929001"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-secondary"
              aria-label="Falar no WhatsApp com Naiane Santos"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 3. Faixa de 3 selos com filete dourado acima e abaixo */}
      <section className="selos-strip" aria-label="Garantias e diferenciais">
        <div className="selos-inner">
          <div className="selo-item">
            <span className="selo-icon" aria-hidden="true">
              ✦
            </span>
            <span className="selo-texto">PRODUTOS ORIGINAIS</span>
          </div>
          <div className="selo-divider" aria-hidden="true"></div>
          <div className="selo-item">
            <span className="selo-icon" aria-hidden="true">
              ✦
            </span>
            <span className="selo-texto">PRONTA ENTREGA E ENCOMENDA</span>
          </div>
          <div className="selo-divider" aria-hidden="true"></div>
          <div className="selo-item">
            <span className="selo-icon" aria-hidden="true">
              ✦
            </span>
            <span className="selo-texto">ATENDIMENTO DIRETO COMIGO</span>
          </div>
        </div>
      </section>

      {/* 4. Dois blocos lado a lado explicando disponibilidade */}
      <section className="explainer-section" aria-label="Tipos de disponibilidade">
        <div className="explainer-grid">
          <div className="explainer-card explainer-pronta">
            <div className="explainer-badge">DISPONIBILIDADE IMEDIATA</div>
            <h2 className="explainer-title">PRONTA ENTREGA</h2>
            <p className="explainer-text">
              Está comigo. Você recebe em até 48h na região de Florianópolis.
            </p>
          </div>
          <div className="explainer-card explainer-encomenda">
            <div className="explainer-badge">NOVO CICLO</div>
            <h2 className="explainer-title">SOB ENCOMENDA</h2>
            <p className="explainer-text">
              Eu peço no portal e você recebe na entrega do próximo ciclo.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Barra de controle logo acima da grade */}
      <section
        id="catalogo-section"
        className="control-section"
        aria-label="Controle e filtros do catálogo"
      >
        <div className="control-inner">
          {/* Campo de busca */}
          <div className="search-wrapper">
            <label htmlFor="campo-busca" className="sr-only">
              Buscar produto ou marca
            </label>
            <div className="search-input-box">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A9707F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="campo-busca"
                type="text"
                placeholder="Buscar produto ou marca"
                className="search-input"
                autoComplete="off"
              />
            </div>
          </div>

          {/* Linha de filtros de disponibilidade */}
          <div className="filter-group">
            <span className="filter-label">Disponibilidade:</span>
            <div className="filter-pills" role="toolbar" aria-label="Filtrar por disponibilidade">
              <button
                type="button"
                data-filtro-disp="Todos"
                aria-pressed="true"
                className="pill-btn pill-btn-active"
              >
                Todos
              </button>
              <button
                type="button"
                data-filtro-disp="pronta"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Pronta entrega
              </button>
              <button
                type="button"
                data-filtro-disp="encomenda"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Sob encomenda
              </button>
            </div>
          </div>

          {/* Linha de filtros de categoria */}
          <div className="filter-group">
            <span className="filter-label">Categorias:</span>
            <div className="filter-pills" role="toolbar" aria-label="Filtrar por categoria">
              <button
                type="button"
                data-filtro-cat="Todos"
                aria-pressed="true"
                className="pill-btn pill-btn-active"
              >
                Todos
              </button>
              <button
                type="button"
                data-filtro-cat="Kits"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Kits
              </button>
              <button
                type="button"
                data-filtro-cat="Feminino"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Feminino
              </button>
              <button
                type="button"
                data-filtro-cat="Masculino"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Masculino
              </button>
              <button
                type="button"
                data-filtro-cat="Cabelos"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Cabelos
              </button>
              <button
                type="button"
                data-filtro-cat="Corpo & Banho"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Corpo & Banho
              </button>
              <button
                type="button"
                data-filtro-cat="Maquiagem"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Maquiagem
              </button>
              <button
                type="button"
                data-filtro-cat="Skincare"
                aria-pressed="false"
                className="pill-btn pill-btn-inactive"
              >
                Skincare
              </button>
            </div>
          </div>

          {/* Contador vivo e Botão Limpar Filtros */}
          <div className="control-footer">
            <span id="live-counter" className="live-counter-text" role="status">
              Mostrando 79 de 79 produtos
            </span>
            <button
              type="button"
              id="btn-limpar-filtros"
              className="btn-limpar"
              style={{ display: 'none' }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>Limpar filtros</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. <div id="grade"></div> — grade gerada 100% por JS */}
      <section className="grade-section" aria-label="Grade de produtos">
        <div id="grade" className="produtos-grade"></div>
      </section>

      {/* 7. Seção "Como funciona" com 3 passos numerados em círculos rosé */}
      <section className="como-funciona-section" aria-label="Como fazer seu pedido">
        <div className="como-funciona-inner">
          <h2 className="section-title">COMO FUNCIONA</h2>
          <p className="section-subtitle">
            Atendimento direto, simples e seguro com a sua revendedora
          </p>

          <div className="passos-grid">
            <div className="passo-card">
              <div className="passo-circle">1</div>
              <h3 className="passo-title">ESCOLHA SEUS PRODUTOS</h3>
              <p className="passo-desc">
                Navegue pelo catálogo, confira os itens para pronta entrega e os disponíveis sob
                encomenda.
              </p>
            </div>

            <div className="passo-card">
              <div className="passo-circle">2</div>
              <h3 className="passo-title">ME CHAME NO WHATSAPP</h3>
              <p className="passo-desc">
                Clique no botão de qualquer produto para abrir uma conversa comigo com a mensagem já
                pronta.
              </p>
            </div>

            <div className="passo-card">
              <div className="passo-circle">3</div>
              <h3 className="passo-title">COMBINO ENTREGA OU ENCOMENDA COM VOCÊ</h3>
              <p className="passo-desc">
                Combinamos a forma de entrega em Florianópolis ou prazo de chegada do pedido com
                total tranquilidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bloco de fechamento rosé arredondado, texto branco */}
      <section className="cta-fechamento-section" aria-label="Contato direto">
        <div className="cta-fechamento-card">
          <h2 className="cta-title">PEÇA PELO WHATSAPP</h2>
          <div className="cta-revendedora">Naiane Santos · Revendedora</div>
          <a
            href="https://wa.me/5548991929001"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-phone"
            aria-label="Ligar ou enviar mensagem no WhatsApp para (48) 99192-9001"
          >
            (48) 99192-9001
          </a>
          <p className="cta-desc">
            Pronta entrega na região de Florianópolis — combino a entrega com você.
          </p>
          <a
            href="https://wa.me/5548991929001"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-whats"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a0.5 .5 0 0 0 1 0V9a0.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a0.5 .5 0 0 0 0 -1h-1a0.5 .5 0 0 0 0 1" />
            </svg>
            <span>Iniciar conversa no WhatsApp</span>
          </a>
        </div>
      </section>

      {/* 9. Rodapé cinza discreto */}
      <footer className="footer-discreto">
        <p className="footer-line">
          Preços sujeitos a alteração conforme disponibilidade. Produtos originais Grupo Boticário.
          Imagens ilustrativas.
        </p>
        <p className="footer-line footer-author">Naiane Santos · Revendedora · (48) 99192-9001</p>
      </footer>
    </div>
  )
}
