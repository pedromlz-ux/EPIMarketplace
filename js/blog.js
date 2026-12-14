/**
 * EPI Marketplace — Blog Integration
 *
 * Estratégia de imagens: para evitar timeout com strings base64 gigantes,
 * selecionamos apenas campos leves como image_url.
 */

const SUPABASE_URL = 'https://knmkacjuyjgxiwdjpggz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtubWthY2p1eWpneGl3ZGpwZ2d6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxMzU2MjcsImV4cCI6MjA5OTcxMTYyN30.G28xb7vjtkcrtWrPKWTex--yUsySxMjUZvP7Q6eEPQc';

const SLUG_IMAGE_MAP = {
  'epis-obrigatorios-principais-equipamentos-seguranca':
    '/img/blog/epis-obrigatorios-colete-refletivo-bota-seguranca.webp',
  'epi-para-trabalho-em-altura-nr-35':
    '/img/blog/epi-para-trabalho-em-altura-nr-35.jpg',
  'epi-para-eletricista-equipamentos-obrigatorios-nr-10':
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
  'guia-pratico-como-se-proteger-no-trabalho-utilizando-epi-de-forma-eficiente':
    '/img/blog/guia-pratico-como-se-proteger-no-trabalho-utilizando-epi-de-forma-eficiente-img1.jpg',
  'ca-de-epi-como-verificar-a-validade-e-por-que-ele-e-essencial-para-a-seguranca':
    '/img/blog/ca-de-epi-como-verificar-a-validade-e-por-que-ele-e-essencial-para-a-seguranca-img1.jpg',
  'nr-10-nr-35-guia-completo-sobre-as-normas-e-epis-necessarios':
    '/img/blog/nr10-nr35-img1.jpg',
  'como-escolher-epi-guia-completo-para-seguranca-e-conformidade':
    '/img/blog/como-escolher-epi-img1.png',
  'o-que-e-epi-significado-tipos-e-exemplos':
    '/img/blog/o-que-e-epi-significado-tipos-e-exemplos.jpg',
  'epi-e-epc-qual-a-diferenca-exemplos-e-quando-usar':
    '/img/blog/epi-e-epc-qual-a-diferenca-exemplos-e-quando-usar.jpg',
  'como-escolher-luva-isolante-para-eletricista':
    '/img/blog/como-escolher-luva-isolante-eletricista.webp',
  'como-escolher-capacete-seguranca-construcao':
    '/img/blog/como-escolher-capacete-seguranca-construcao.webp',
  'ferramentas-isoladas-1000v-guia-para-eletricistas':
    '/img/blog/ferramentas-isoladas-1000v-manutencao-eletrica.webp',
  'talabarte-nr-35-simples-ou-duplo':
    '/img/blog/talabarte-nr-35-simples-ou-duplo.webp',
};

const DEFAULT_IMG = '/img/blog/o-que-e-epi-significado-tipos-e-exemplos.jpg';

// _supabase initialized inside function

function getImageForPost(post) {
  if (SLUG_IMAGE_MAP[post.slug]) return SLUG_IMAGE_MAP[post.slug];
  if (post.image_url && post.image_url.trim() !== '') return post.image_url;
  return DEFAULT_IMG;
}

let allPosts = [];
let visibleCount = 3;

const LOCAL_FEATURED_POSTS = [
  { title: 'Trava-Quedas Retrátil ou Deslizante: Como Escolher', category: 'Trabalho em Altura & NR-35', slug: 'trava-quedas-retratil-ou-deslizante', date: '2026-12-14', image_url: '/img/blog/trava-quedas-retratil-ou-deslizante.webp', image_alt: 'Ilustração editorial de trava-quedas retrátil, dispositivo deslizante, corda e cinturão sobre uma bancada.', summary: 'Compare trava-quedas retrátil e deslizante e veja os critérios de seleção, inspeção e cotação para trabalho em altura.' },
  { title: 'Como Selecionar EPI para Empresas: Guia NR-6', category: 'Segurança do Trabalho & NR-6', slug: 'como-selecionar-epi-para-empresas-nr-6', date: '2026-11-30', image_url: '/img/blog/como-selecionar-epi-para-empresas-nr-6.webp', image_alt: 'Profissional de segurança avalia equipamentos de proteção em bancada industrial.', summary: 'Um guia prático para selecionar, conferir e cotar EPIs para equipes com base nos riscos da atividade e na NR-6.' },
  {
    title: 'Talabarte NR-35: Simples ou Duplo?',
    category: 'Trabalho em Altura & NR-35',
    slug: 'talabarte-nr-35-simples-ou-duplo',
    date: '2026-11-09',
    image_url: '/img/blog/talabarte-nr-35-simples-ou-duplo.webp',
    image_alt: 'Profissional em treinamento de trabalho em altura usando cinto paraquedista e talabarte duplo em Y com absorvedor de energia.',
    summary: 'Entenda o que avaliar ao comparar talabarte simples ou duplo para trabalho em altura, sempre conforme análise de risco e sistema de proteção.',
  },
  {
    title: 'Ferramentas Isoladas 1000V: Guia para Eletricistas',
    category: 'Eletricidade & NR-10',
    slug: 'ferramentas-isoladas-1000v-guia-para-eletricistas',
    date: '2026-10-29',
    image_url: '/img/blog/ferramentas-isoladas-1000v-manutencao-eletrica.webp',
    image_alt: 'Ferramentas isoladas 1000V, incluindo alicates e chaves isoladas, organizadas em bancada de manutenção elétrica.',
    summary: 'Guia para escolher ferramentas isoladas 1000V conforme a atividade, a documentação do fabricante e o procedimento de manutenção elétrica.',
  },
  {
    title: 'Capacete de Segurança: Como Escolher para Obra',
    category: 'Construção & Proteção da Cabeça',
    slug: 'como-escolher-capacete-seguranca-construcao',
    date: '2026-10-05',
    image_url: '/img/blog/como-escolher-capacete-seguranca-construcao.webp',
    image_alt: 'Profissional de obra inspecionando a suspensão interna de um capacete de segurança branco em canteiro de construção.',
    summary: 'Aprenda como escolher capacete de segurança para construção com critérios de risco, ajuste, CA, jugular e conservação.',
  },
  {
    title: 'Luva Isolante: Como Escolher para Eletricista',
    category: 'Eletricidade & NR-10',
    slug: 'como-escolher-luva-isolante-para-eletricista',
    date: '2026-09-28',
    image_url: '/img/blog/como-escolher-luva-isolante-eletricista.webp',
    image_alt: 'Eletricista inspecionando um par de luvas isolantes de borracha laranja antes de uma atividade de manutenção elétrica.',
    summary: 'Veja como escolher luva isolante para eletricista com critérios de aplicação, documentação, CA, conservação e cotação técnica.',
  },
];

function renderVisiblePosts() {
  const grid = document.getElementById('blog-grid');
  const countLabel = document.querySelector('.blog-count-label');
  const loadMoreBtn = document.querySelector('.btn-ver-mais');
  
  if (!grid) return;
  grid.innerHTML = '';

  const postsToShow = allPosts.slice(0, visibleCount);

  postsToShow.forEach((post, idx) => {
    const imgUrl = getImageForPost(post);
    const imgAlt = post.image_alt || post.title || 'Artigo sobre EPI';

    const article = document.createElement('article');
    // Maintain reveal animation for newly added cards, but delay them if needed
    article.className = 'blog-card reveal visible';
    if (idx >= 3) {
      article.style.animation = `cardEnter 0.45s ease-out ${(idx - 3) * 0.1}s both`;
    } else {
      article.style.animation = 'none';
    }
    
    article.innerHTML = `
      <img src="${imgUrl}" alt="${imgAlt}" class="blog-card__img" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='${DEFAULT_IMG}';">
      <div class="blog-card__body">
        <span class="blog-card__tag">${post.category || 'EPI'}</span>
        <h2 class="blog-card__title">${post.title}</h2>
        <p class="blog-card__desc">${post.summary || ''}</p>
        <a href="/blog/${post.slug}" class="blog-card__link">
          Ler artigo completo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    `;
    grid.appendChild(article);
  });

  if (countLabel) {
    countLabel.innerHTML = `Mostrando <strong>${postsToShow.length}</strong> de <strong>${allPosts.length}</strong> artigos`;
  }

  if (loadMoreBtn) {
    if (visibleCount >= allPosts.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'inline-flex';
      // Remover o alert('Mais artigos serão publicados em breve!') que estava no HTML
      loadMoreBtn.removeAttribute('onclick');
      loadMoreBtn.onclick = (e) => {
        e.preventDefault();
        visibleCount = allPosts.length;
        renderVisiblePosts();
      };
    }
  }
}

async function loadBlogPosts() {
  try {
    const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data: posts, error } = await _supabase
      .from('blog_posts')
      .select('id,title,summary,slug,category,date,image_alt,image_url,published')
      .eq('published', true)
      .order('date', { ascending: false });

    if (error) throw error;

    const remotePosts = posts || [];
    const remoteSlugs = new Set(remotePosts.map((post) => post.slug));
    allPosts = [...LOCAL_FEATURED_POSTS.filter((post) => !remoteSlugs.has(post.slug)), ...remotePosts]
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    renderVisiblePosts();
  } catch (err) {
    console.warn('Blog: erro ao carregar posts do Supabase.', err.message);
    // Keep the server-rendered cards visible when the remote feed is down.
    // The local featured post is included in that static fallback.
  }
}

document.addEventListener('DOMContentLoaded', loadBlogPosts);
