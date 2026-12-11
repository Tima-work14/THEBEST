const MAIN_PHOTO_WIDTH = 480;
const RANK_PHOTO_WIDTH = 96;
import { enqueueCloudVote, isTatnetReady, loadAllWinnerVotes } from './tatnet.js';

const PLAYER_DEFINITIONS = [
  { id: 'egor', name: 'Егор', initials: 'Е', color: 'coral', photo: 'https://sun9-67.vkuserphoto.ru/s/v1/ig2/SZTR23K6_D5oDoZpvD5pHCEPZUZo42NIzIiY2WBEs-FP-Dii51WIEjbkfsN-9o0uR6cD01-wMU2qgNwCJX4QJYzUq3wKvg.jpg?quality=95&as=32x33,48x49,72x73,108x110,160x163,240x244,290x295&from=bu&cs=290x0' },
  { id: 'oisha', name: 'Ойша', initials: 'О', color: 'lime', photo: 'https://sun9-71.vkuserphoto.ru/s/v1/ig2/1v3HuPNqGeH68kIv15LXMIE2DQESytBXPGeU4E9wteufNI4tnUedXZ5iosfL3aIK1WcZCDmQYio6K91Mx4l0guNBOepUVg.jpg?quality=95&as=32x106,48x160,72x239,108x359,157x522&from=bu&cs=157x0' },
  { id: 'muratkov', name: 'Муратков', initials: 'М', color: 'blue', photo: 'https://sun9-65.vkuserphoto.ru/s/v1/ig2/9OpLOyY2u6gNuMBKkEfhrGlTWNHHIQm8_PKKAbszEz28swwl3nXMPBQuQeG_mrJp471FZYoaMzaSOa4dg6NJPN66.jpg?quality=95&as=32x57,48x85,72x128,108x192,160x284,240x427,360x640,480x853,540x960,640x1138,720x1280,1080x1920&from=bu&cs=1080x0' },
  { id: 'kosorukov', name: 'Косоруков', initials: 'К', color: 'coral', photo: 'https://sun9-64.vkuserphoto.ru/s/v1/ig2/Jq1OtMdIYaO1cV99USszaXLOIE-9bAJxFQktEYmlDzY64dYYdEPHNnNihdOCGYBn4fJgIoxJ0KitYJegolietWG3GQQd4g.jpg?quality=95&as=32x82,48x124,72x186,108x278,160x412,240x619,360x928,480x1237,540x1392,640x1649,720x1856,745x1920&from=bu&cs=745x0' },
  { id: 'lisin', name: 'Лисин', initials: 'Л', color: 'lime', photo: 'https://sun9-67.vkuserphoto.ru/s/v1/ig2/AbKGvSHxmYUhH60sM-9tStyV1uwd0yRIF2qeOGthmJp4JdvThJsI5xca3UVK6OLOKXIe2SUvV6BPpvS7CLl-n5EfktRq0g.jpg?quality=95&as=32x57,48x85,72x128,108x192,160x284,240x427,360x640,480x853,540x960,640x1138,720x1280,1080x1920&from=bu&cs=1080x0' },
  { id: 'semyon', name: 'Семён', initials: 'С', color: 'blue', photo: 'https://sun9-72.vkuserphoto.ru/s/v1/ig2/avZH3LXuzoW67IqKIK1wzsPNMOWYHogg_2-bbxS0Txdny1QBdSoOe4r1b8dwLSZ0gqtbNVaDEgdBZxE_RPlXRswBl7rkCQ.jpg?quality=95&as=32x54,48x82,72x123,108x184,160x272,240x409,360x613,480x817,540x919,640x1089,720x1226,1080x1838,1128x1920&from=bu&cs=1128x0' },
  { id: 'alina', name: 'Алина', initials: 'А', color: 'coral', photo: 'https://sun9-4.vkuserphoto.ru/s/v1/ig2/tQBUVAs3Sl45EFAcwKLiGwRXIxaJUDczPY62yHB_5-XOrvlYniVymGZyWCuvtnI21r8xYJF-ZGQixJz70HD2vASYQRhIWw.jpg?quality=95&as=32x57,48x86,72x129,108x194,160x287,240x431,360x646,395x709&from=bu&cs=395x0' },
  { id: 'sabrina', name: 'Сабрина', initials: 'С', color: 'lime', photo: 'https://sun9-52.vkuserphoto.ru/s/v1/ig2/KlH1JIACniYoEdyYI8IIF9RDxvhjA7OTTUac_wNRI6DXa_KO5cKIzr3ej9XQQr3n0DbkUuIyBHXfiyWb21voiIPSi66SPw.jpg?quality=95&as=32x46,48x69,72x104,108x156,160x232,240x347,360x521,480x695,490x709&from=bu&cs=490x0' },
  { id: 'sofia', name: 'София', initials: 'С', color: 'blue', photo: 'https://sun9-51.vkuserphoto.ru/s/v1/ig2/fdP3EEibPZsFEaY8_gvgMWj2GyPwPYL2eIFDL8P5okErZu-GSYnbXzifWVyVzP_xeyXcu0tLDRpGNk56iN6ifgdfly4m_A.jpg?quality=95&as=32x57,48x85,72x128,108x192,160x284,240x426,360x640,399x709&from=bu&cs=399x0' },
  { id: 'mark', name: 'Марк', initials: 'М', color: 'coral', photo: 'https://sun9-53.vkuserphoto.ru/s/v1/ig2/plFwkPaGjcyxXFqMVwWQ4Ud2Vg4MDXVZWg5SKgQgtZ9YXSy1fj06BWk0YGuec3ObiSTbCIODX6ulG4jVQzPJmUlLoYAEhQ.jpg?quality=95&as=32x46,48x69,72x103,108x154,160x229,240x343,360x515,480x686,496x709&from=bu&cs=496x0' },
  { id: 'vova', name: 'Вова', initials: 'В', color: 'lime', photo: 'https://sun9-48.vkuserphoto.ru/s/v1/ig2/gHEl0hgjaoqC0Zkb9-qo9CDA52Z700oPscV2HfyqHQyyqC-14FqNh124ZdkqBeRaP15ju6VPaEIYRPpb_C78gvo5.jpg?quality=95&as=32x33,48x50,72x74,108x111,160x165,240x248,360x371,480x495,540x557,630x650&from=bu&cs=630x0' },
  { id: 'gorbunov', name: 'Горбунов', initials: 'Г', color: 'blue', photo: 'https://sun9-40.vkuserphoto.ru/s/v1/ig2/OhE5S8ouKHjn5wYWibRYHBy6lkhYImXHnG4k40Zr-O97zAxsa7QBrErIB4HY4DDyACM0VybXesj5Dqve5vyGGu9D.jpg?quality=95&as=32x44,48x67,72x100,108x150,160x222,240x333,360x499,480x666,511x709&from=bu&cs=511x0' },
  { id: 'lena', name: 'Лена', initials: 'Л', color: 'coral', photo: 'https://sun9-72.vkuserphoto.ru/s/v1/ig2/WMKzU0TyYM3gRSBgna3gxeuoomkikb0iTwVwc5cVexzGC31bspamVXy7dAL-QUVWD_gFM4o9rFoKoEQZUEN5caOx.jpg?quality=95&as=32x40,48x60,72x91,108x136,160x201,240x302,360x453,480x604,540x680,563x709&from=bu&cs=563x0' },
  { id: 'kolya', name: 'Коля', initials: 'К', color: 'lime', photo: 'https://sun9-47.vkuserphoto.ru/s/v1/ig2/LcitPL_rOSBEYB2tK9zDdzJ6D9pKBXLIT0xkMlivoKB7KVJTK3oh8nAPb-OT-K845dsHaQEnfg_QanMSkGYeMgTo.jpg?quality=95&as=32x75,48x113,72x169,108x254,160x376,240x563,302x709&from=bu&cs=302x0' },
  { id: 'gosha', name: 'Гоша', initials: 'Г', color: 'blue', photo: 'https://sun9-16.vkuserphoto.ru/s/v1/ig2/2QwAPU4Pb1kQ4zMLOeLnLLmc7Mise0v-1JSbfeMrN5rD1jEZ92EnwKJyT7y0gsJ-BwIizYLz9M050U6YXrsRLxQs.jpg?quality=95&as=32x138,48x208,72x311,108x467,160x692,164x709&from=bu&cs=164x0' },
  { id: 'arseniy', name: 'Арсений', initials: 'А', color: 'coral', photo: 'https://sun9-64.vkuserphoto.ru/s/v1/ig2/G3SK_klkwv9pRIubKb2zibd1jlVSnMWq-fw_LwdNF_-m2lXVug34CvyqHUPcGVzqQ80voW4SnOiKmo8AvzUom0X33eng_A.jpg?quality=95&as=32x41,48x61,72x91,108x137,160x203,240x305,360x457,480x610,540x686,558x709&from=bu&cs=558x0' },
  { id: 'maksim', name: 'Максим', initials: 'М', color: 'lime', photo: 'https://sun9-83.vkuserphoto.ru/s/v1/ig2/3s7rEPxrFn_gsXCSh9DhkCyU7byh-MuGKScfLM23tdkGuN90L_Z8dnDtlIIiirI1VH7v2qOJGazQaF8BUAV-K8oJiCOjrQ.jpg?quality=95&as=32x60,48x91,72x136,108x204,160x302,240x454,360x681,375x709&from=bu&cs=375x0' },
  { id: 'stepa', name: 'Стёпа', initials: 'С', color: 'blue', photo: 'https://sun9-84.vkuserphoto.ru/s/v1/ig2/VyXQ9HgBbAVdvpeU2qCX1TDvagvX7AMf096k-IKNF1qQENblysNQArzknLUxTFsuKC5e24S38pP36I6uXm3mp2i0.jpg?quality=95&as=32x119,48x178,72x267,108x401,160x594,191x709&from=bu&cs=191x0' },
  { id: 'vika', name: 'Вика', initials: 'В', color: 'coral', photo: 'https://sun9-84.vkuserphoto.ru/s/v1/ig2/VKvKzMip_zEZyJOYN4wlsocMj8sEZCfosPI_G5tpiHKDHE5RtjJvj-kIOmsbbC2J8QpMqz-T4nW_oDwx2-Y1v45xMqporA.jpg?quality=95&as=32x80,48x120,72x180,108x271,160x401,240x601,283x709&from=bu&cs=283x0' },
  { id: 'alisa', name: 'Алиса', initials: 'А', color: 'lime', photo: 'https://sun9-77.vkuserphoto.ru/s/v1/ig2/zB62ani7XZzejiwIZcNkogM8fSR4VlgmpqwR34VOBdqOYZkAKuRD8S-XlBYjKi3C_L7cKpSYTvAoWdGnI_auUpLc.jpg?quality=95&as=32x128,48x192,72x288,108x433,160x641,177x709&from=bu&cs=177x0' },
  { id: 'elmira', name: 'Эльмира', initials: 'Э', color: 'blue', photo: 'https://sun9-4.vkuserphoto.ru/s/v1/ig2/sJPQHQ_xpAAsB1Wq3H47eGJQrOUxzGNi2jPWuFb4QNSzSOUWvLmV3kk_Rz7vVis3SlPpl4_194gC9AlQbr0jgXcu.jpg?quality=95&as=32x77,48x115,72x172,108x259,160x383,240x575,296x709&from=bu&cs=296x0' },
  { id: 'mochalov', name: 'Мочалов', initials: 'М', color: 'coral', photo: 'https://sun9-71.vkuserphoto.ru/s/v1/ig2/AxFnCkv87qhplyhqX8rh6joDe-uUQF3jEFX72q9bz3yr5Reu6WvG87zX80S8tIJYwPlVW5rDqfjCrOtrG3DPRF0x.jpg?quality=95&as=32x64,48x96,72x145,108x217,160x321,240x482,353x709&from=bu&cs=353x0' },
  { id: 'slava-back', name: 'Слава, со спины', initials: 'С', color: 'lime', photo: 'https://sun9-56.vkuserphoto.ru/s/v1/ig2/_nECV3KTZxuY-caE_3NzXNF_8ACZP-W57jrMaPjfCsoS0BOK7GAOUslq5dplh2JiP36tMEK-w_pWNoRV94BBsaLX.jpg?quality=95&as=32x49,48x74,72x111,108x166,160x246,240x369,360x554,461x709&from=bu&cs=461x0' },
  { id: 'artemiy', name: 'Артемий', initials: 'А', color: 'blue', photo: 'https://sun9-66.vkuserphoto.ru/s/v1/ig2/y4bJC62SIMBIjePye6sxkIUn7e_6ojrF1u_bK4j0gyXaxI3KaeovowqUmEcx_CMx8Z1pA5p5UXTNFqrMvzqlxmSI.jpg?quality=95&as=32x64,48x96,72x143,108x215,160x319,240x478,356x709&from=bu&cs=356x0' },
  { id: 'tanya', name: 'Таня', initials: 'Т', color: 'coral', photo: 'https://sun9-53.vkuserphoto.ru/s/v1/ig2/uN-1Aps6aU6GVdP-imiv6kI6bBht94hwuM3ItyfmgeiZ-DWC_yATODSabVFfmNM7JZsb-UUvxTbZ-gPKiKf7Tyzoj7pT7w.jpg?quality=95&as=32x60,48x90,72x135,108x203,160x300,240x450,360x675,378x709&from=bu&cs=378x0' },
  { id: 'antonyuk', name: 'Антонюк', initials: 'А', color: 'lime', photo: 'https://sun9-65.vkuserphoto.ru/s/v1/ig2/_7XyVmbIAKg0687VVN9MFi4PXCEy22J_oYol0nw7U4xsoyCRjCUpdLKaBypu6OcqCRf_MujTf-10XEOgNbdA7s-CDbaLCw.jpg?quality=95&as=32x30,48x45,72x67,108x101,160x150,240x224,262x245&from=bu&u=3lRTdu5IegOH6sWlY0cGKktl06pRFvwsVE3jHe9HL54&cs=262x0' },
  { id: 'kosov', name: 'Косов', initials: 'К', color: 'blue', photo: 'https://sun9-8.vkuserphoto.ru/s/v1/ig2/rlebbfUy0In48NJv1ff4tHLoKCqgWHOix4OSS8Sfkin8HFa02PBAY97HtEQaRrtxbXcDM_e9D0GxinW81i0h93Au.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960&from=bu&u=dES1rkRqV526y7rwHQGhd1FeF3N0N88SrxXSK4lehfo&cs=720x0' },
];

const COPY = {
  battle: {
    prompt: 'Нажми на фото, чтобы проголосовать',
    voteSaving: 'Сохраняем голос в общем рейтинге…',
    photoPlaceholder: 'МЕСТО ДЛЯ ФОТО',
    photoAlt: 'Фото участника {name}',
    voteFor: 'Проголосовать за {name}',
    or: 'или',
    voteRecorded: 'Голос за {name} принят. Следующая битва уже здесь.',
  },
  globalRating: {
    loading: 'Загрузка общего рейтинга…',
    loaded: 'Участников в рейтинге: {count}',
  },
  errors: {
    load: 'Не удалось загрузить рейтинг, но выбор всё равно доступен.',
    save: 'Голос принят, но рейтинг не удалось сохранить.',
    notReady: 'Подожди секунду — турнир загружается.',
    cloudVote: 'Не удалось сохранить голос в общем рейтинге. Попробуй ещё раз.',
    globalRating: 'Не удалось загрузить общий рейтинг. Проверь подключение.',
  },
};

const t = (key, values = {}) => {
  const value = key.split('.').reduce((current, part) => current?.[part], COPY);
  return String(value ?? key).replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? `{${name}}`));
};
let state = null;
let appReady = false;
let lastFocusedElement = null;
let globalRatingRequestId = 0;
let ratingLoadInFlight = false;
const preloadedPhotoUrls = new Set();

function getOptimizedPhotoUrl(photo, width = 480) {
  if (!photo) return '';
  try {
    const url = new URL(photo);
    // Use one of the sizes already advertised by VK. Inventing a larger
    // size can make some CDN variants fail, especially for narrow portraits.
    const advertisedWidths = String(url.searchParams.get('as') || '')
      .split(',')
      .map((variant) => Number.parseInt(variant.split('x')[0], 10))
      .filter((variantWidth) => Number.isFinite(variantWidth) && variantWidth > 0);
    if (advertisedWidths.length) {
      const usableWidths = advertisedWidths.filter((variantWidth) => variantWidth <= width);
      const selectedWidth = usableWidths.length ? Math.max(...usableWidths) : Math.min(...advertisedWidths);
      url.searchParams.set('cs', `${selectedWidth}x0`);
    }
    url.searchParams.set('quality', '95');
    return url.toString();
  } catch (error) {
    return photo;
  }
}

function schedulePhotoPreload() {
  if (!state) return;
  const currentIds = new Set(Array.isArray(state.currentMatch) ? state.currentMatch : []);
  const upcomingPlayers = state.players
    .filter((player) => !currentIds.has(player.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  // Warm only two possible next photos. They stay low priority so they never
  // compete with the two photos that are visible right now.
  upcomingPlayers.forEach((player) => {
    const src = getOptimizedPhotoUrl(player.photo, MAIN_PHOTO_WIDTH);
    if (!src || preloadedPhotoUrls.has(src)) return;
    preloadedPhotoUrls.add(src);
    const image = new Image();
    image.decoding = 'async';
    image.loading = 'lazy';
    image.fetchPriority = 'low';
    image.src = src;
  });
}

const dom = {
  mainContent: document.getElementById('top'),
  footerHint: document.getElementById('footerHint'),
  siteFooter: document.getElementById('siteFooter'),
  fighters: document.getElementById('fighters'),
  voteStatusText: document.getElementById('voteStatusText'),
  ratingPanel: document.getElementById('ratingPanel'),
  policyLink: document.getElementById('policyLink'),
  policyPanel: document.getElementById('policyPanel'),
  closePolicy: document.getElementById('closePolicy'),
  closePolicyBottom: document.getElementById('closePolicyBottom'),
  globalRatingList: document.getElementById('globalRatingList'),
  globalRatingStatus: document.getElementById('globalRatingStatus'),
  ratingButtonTop: document.getElementById('ratingButtonTop'),
  refreshGlobalRating: document.getElementById('refreshGlobalRating'),
  closeRating: document.getElementById('closeRating'),
  closeRatingBottom: document.getElementById('closeRatingBottom'),
};

const FOCUSABLE_SELECTOR = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

function setAppBusy(isBusy) {
  dom.mainContent?.setAttribute('aria-busy', String(isBusy));
  if (dom.ratingButtonTop) {
    dom.ratingButtonTop.disabled = isBusy;
    dom.ratingButtonTop.setAttribute('aria-busy', String(isBusy));
  }
}

function trapRatingFocus(event) {
  if (event.key !== 'Tab' || dom.ratingPanel?.hidden) return;
  const focusable = [...dom.ratingPanel.querySelectorAll(FOCUSABLE_SELECTOR)];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function trapPolicyFocus(event) {
  if (event.key !== 'Tab' || dom.policyPanel?.hidden) return;
  const focusable = [...dom.policyPanel.querySelectorAll(FOCUSABLE_SELECTOR)];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function cloneSeedPlayers() {
  return PLAYER_DEFINITIONS.map((player) => ({ ...player }));
}

function makeFreshState() {
  return { players: cloneSeedPlayers(), round: 0, votes: 0, currentMatch: [], lastPairKey: '' };
}

function getPairKey(firstId, secondId) {
  return [String(firstId || ''), String(secondId || '')].sort().join('|');
}

function isValidMatch(match) {
  if (!Array.isArray(match) || match.length !== 2 || match[0] === match[1]) return false;
  return match.every((id) => PLAYER_DEFINITIONS.some((player) => player.id === id));
}

function pickRandomMatch(excludedPairKey = '') {
  if (!state || state.players.length < 2) return [];
  const pairs = [];
  for (let firstIndex = 0; firstIndex < state.players.length - 1; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < state.players.length; secondIndex += 1) {
      const first = state.players[firstIndex];
      const second = state.players[secondIndex];
      if (getPairKey(first.id, second.id) !== excludedPairKey) {
        pairs.push([first.id, second.id]);
      }
    }
  }
  if (!pairs.length) return [];
  return pairs[Math.floor(Math.random() * pairs.length)];
}

async function loadGlobalRating({ silent = false } = {}) {
  if (!dom.globalRatingList || !dom.globalRatingStatus || ratingLoadInFlight) return;
  ratingLoadInFlight = true;
  const requestId = ++globalRatingRequestId;
  const hasRenderedRows = dom.globalRatingList.children.length > 0;
  if (!silent || !hasRenderedRows) dom.globalRatingStatus.textContent = t('globalRating.loading');
  if (dom.refreshGlobalRating) {
    dom.refreshGlobalRating.disabled = true;
    dom.refreshGlobalRating.setAttribute('aria-busy', 'true');
  }

  if (!isTatnetReady()) {
    console.error('[FACEBATTLE] Tatnet API не загрузился.');
    if (requestId === globalRatingRequestId) {
      renderGlobalRating([]);
      dom.globalRatingStatus.textContent = t('errors.globalRating');
    }
    dom.refreshGlobalRating?.removeAttribute('aria-busy');
    if (dom.refreshGlobalRating) dom.refreshGlobalRating.disabled = false;
    ratingLoadInFlight = false;
    return;
  }

  try {
    const data = await loadAllWinnerVotes();
    if (requestId === globalRatingRequestId) renderGlobalRating(data);
  } catch (error) {
    console.error('[FACEBATTLE] Не удалось загрузить общий рейтинг через Tatnet API:', error);
    if (requestId === globalRatingRequestId) {
      if (!hasRenderedRows) renderGlobalRating([]);
      dom.globalRatingStatus.textContent = t('errors.globalRating');
    }
  } finally {
    ratingLoadInFlight = false;
    if (requestId === globalRatingRequestId) {
      dom.refreshGlobalRating?.removeAttribute('aria-busy');
      if (dom.refreshGlobalRating) dom.refreshGlobalRating.disabled = false;
    }
  }
}

function renderGlobalRating(data) {
  if (!dom.globalRatingList || !dom.globalRatingStatus) return;
  const winsByName = new Map(PLAYER_DEFINITIONS.map((player) => [player.name, 0]));
  if (data instanceof Map) {
    data.forEach((wins, winnerName) => {
      if (winsByName.has(winnerName)) winsByName.set(winnerName, Number(wins) || 0);
    });
  } else {
    (Array.isArray(data) ? data : []).forEach((vote) => {
      const winnerName = String(vote?.winner_name || '').trim();
      if (!winnerName || !winsByName.has(winnerName)) return;
      winsByName.set(winnerName, winsByName.get(winnerName) + 1);
    });
  }

  const sorted = [...winsByName.entries()].sort((a, b) => Number(b[1]) - Number(a[1]) || a[0].localeCompare(b[0], 'ru'));
  dom.globalRatingStatus.textContent = t('globalRating.loaded', { count: sorted.length });
  const previousRows = new Map([...dom.globalRatingList.children]
    .map((row) => [row.dataset.playerId, row]));
  const previousPositions = new Map([...dom.globalRatingList.children]
    .map((row) => [row.dataset.playerId, row.getBoundingClientRect()]));
  const nextRows = [];

  sorted.forEach(([name, wins], index) => {
    const player = getPlayerByName(name);
    const row = previousRows.get(player.id) || makeRankingRow(player);
    row.querySelector('.rank-number').textContent = String(index + 1).padStart(2, '0');
    animateRankPoints(row.querySelector('.rank-points'), wins);
    nextRows.push(row);
  });

  dom.globalRatingList.replaceChildren(...nextRows);
  animateRankingMoves(nextRows, previousPositions);
}

function makeRankingRow(player) {
  const row = makeElement('div', 'ranking-row global-ranking-row');
  row.dataset.playerId = player.id;
  const person = makeElement('div', 'ranking-person');
  const rank = makeElement('span', 'rank-number');
  const avatar = makeRankAvatar(player);
  const playerName = makeElement('span', 'rank-name', player.name);
  const winCount = makeElement('span', 'rank-points', '0');
  person.append(rank, avatar, playerName);
  row.append(person, winCount);
  return row;
}

function animateRankPoints(element, nextValue) {
  if (!element) return;
  const target = Math.max(0, Number(nextValue) || 0);
  const current = Math.max(0, Number(element.textContent) || 0);
  if (current === target) return;

  if (element.__numberAnimationFrame) cancelAnimationFrame(element.__numberAnimationFrame);
  const startedAt = performance.now();
  const duration = 520;
  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - ((1 - progress) ** 3);
    element.textContent = String(Math.round(current + ((target - current) * eased)));
    if (progress < 1) {
      element.__numberAnimationFrame = requestAnimationFrame(step);
    } else {
      element.__numberAnimationFrame = 0;
      element.classList.remove('rank-points--changed');
      void element.offsetWidth;
      element.classList.add('rank-points--changed');
    }
  };
  element.__numberAnimationFrame = requestAnimationFrame(step);
}

function animateRankingMoves(rows, previousPositions) {
  rows.forEach((row) => {
    const previous = previousPositions.get(row.dataset.playerId);
    if (!previous) return;
    const current = row.getBoundingClientRect();
    const deltaY = previous.top - current.top;
    if (Math.abs(deltaY) < 1) return;
    row.style.transform = `translateY(${deltaY}px)`;
    row.style.transition = 'none';
    requestAnimationFrame(() => {
      row.style.transition = 'transform 620ms cubic-bezier(.2,.82,.25,1)';
      row.style.transform = 'translateY(0)';
      row.classList.add('ranking-row--moving');
      window.setTimeout(() => {
        row.style.transition = '';
        row.style.transform = '';
        row.classList.remove('ranking-row--moving');
      }, 660);
    });
  });
}

function setStatus(message) {
  if (dom.voteStatusText) dom.voteStatusText.textContent = message;
}

function applyInstantRatingWin(winnerName) {
  if (!dom.globalRatingList || !dom.globalRatingList.children.length) return false;

  const winner = getPlayerByName(winnerName);
  const rows = [...dom.globalRatingList.children];
  const winnerRow = rows.find((row) => row.dataset.playerId === winner.id);
  if (!winnerRow) return false;

  const previousPositions = new Map(rows.map((row) => [
    row.dataset.playerId,
    row.getBoundingClientRect(),
  ]));
  const nextPoints = new Map(rows.map((row) => [
    row.dataset.playerId,
    Math.max(0, Number(row.querySelector('.rank-points')?.textContent) || 0),
  ]));
  nextPoints.set(winner.id, (nextPoints.get(winner.id) || 0) + 1);

  const nextRows = rows.sort((firstRow, secondRow) => {
    const pointsDifference = nextPoints.get(secondRow.dataset.playerId) - nextPoints.get(firstRow.dataset.playerId);
    if (pointsDifference !== 0) return pointsDifference;
    const firstName = firstRow.querySelector('.rank-name')?.textContent || '';
    const secondName = secondRow.querySelector('.rank-name')?.textContent || '';
    return firstName.localeCompare(secondName, 'ru');
  });

  nextRows.forEach((row, index) => {
    row.querySelector('.rank-number').textContent = String(index + 1).padStart(2, '0');
    animateRankPoints(row.querySelector('.rank-points'), nextPoints.get(row.dataset.playerId));
  });

  dom.globalRatingList.replaceChildren(...nextRows);
  animateRankingMoves(nextRows, previousPositions);
  return true;
}

function getPlayer(id) {
  return state.players.find((player) => player.id === id);
}

function getPlayerByName(name) {
  const normalizedName = String(name || '').trim();
  return PLAYER_DEFINITIONS.find((player) => player.name === normalizedName) || {
    id: `global-${normalizedName}`,
    name: normalizedName,
    initials: normalizedName.slice(0, 1) || '?',
    color: 'blue',
    photo: ''
  };
}

function getCurrentMatch() {
  if (!state || state.players.length < 2) return [];
  if (isValidMatch(state.currentMatch)) {
    const first = getPlayer(state.currentMatch[0]);
    const second = getPlayer(state.currentMatch[1]);
    if (first && second) return [first, second];
  }

  const nextMatch = pickRandomMatch(state.lastPairKey || '');
  state.currentMatch = nextMatch;
  state.lastPairKey = nextMatch.length === 2 ? getPairKey(nextMatch[0], nextMatch[1]) : '';
  return nextMatch.map((id) => getPlayer(id)).filter(Boolean);
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makePhoto(player) {
  if (player.photo) {
    const image = document.createElement('img');
    image.className = 'avatar photo-image';
    const photoUrl = getOptimizedPhotoUrl(player.photo, MAIN_PHOTO_WIDTH);
    preloadedPhotoUrls.add(photoUrl);
    image.src = photoUrl;
    image.alt = t('battle.photoAlt', { name: player.name });
    image.loading = 'eager';
    image.decoding = 'async';
    image.fetchPriority = 'high';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => {
      image.replaceWith(makePlaceholder(player));
    }, { once: true });
    return image;
  }
  return makePlaceholder(player);
}

function makePlaceholder(player) {
  const avatar = makeElement('div', `avatar avatar--${player.color}`, player.initials);
  avatar.setAttribute('aria-hidden', 'true');
  return avatar;
}

function renderBattle() {
  if (!dom.fighters || !state) return;
  const fighters = getCurrentMatch();
  dom.fighters.replaceChildren();

  fighters.forEach((player, index) => {
    const card = makeElement('article', 'fighter-card');
    card.dataset.playerId = player.id;

    const visual = makeElement('button', 'fighter-card__visual');
    visual.type = 'button';
    visual.setAttribute('aria-label', t('battle.voteFor', { name: player.name }));
    visual.addEventListener('click', () => castVote(player.id));

    const number = makeElement('span', 'fighter-number', `0${index + 1}`);
    const photo = makePhoto(player);
    visual.append(number, photo);
    if (!player.photo) visual.append(makeElement('span', 'photo-label', t('battle.photoPlaceholder')));

    const info = makeElement('div', 'fighter-card__info');
    const name = makeElement('h2', 'fighter-name', player.name);
    info.append(name);
    card.append(visual, info);
    dom.fighters.append(card);

    if (index === 0) {
      const versus = makeElement('span', 'vs-badge', t('battle.or'));
      versus.setAttribute('aria-hidden', 'true');
      dom.fighters.append(versus);
    }
  });
  schedulePhotoPreload();
}

function castVote(winnerId) {
  if (!state || !appReady) {
    setStatus(t('errors.notReady'));
    return;
  }

  const [first, second] = getCurrentMatch();
  if (!first || !second) return;
  const winner = winnerId === first.id ? first : second;
  const loser = winnerId === first.id ? second : first;
  const currentPairKey = getPairKey(first.id, second.id);

  // Change the visible match first. The cloud request is deliberately
  // fire-and-forget so a slow network can never block the next vote or photo.
  state.round += 1;
  state.votes += 1;
  state.currentMatch = pickRandomMatch(currentPairKey);
  state.lastPairKey = currentPairKey;
  renderBattle();
  setStatus(t('battle.voteRecorded', { name: winner.name }));

  // Show the new win in the open table immediately. The cloud save below
  // remains the source of truth and confirms this optimistic visual update.
  const ratingIsOpen = dom.ratingPanel && !dom.ratingPanel.hidden;
  const ratingUpdatedInstantly = ratingIsOpen && applyInstantRatingWin(winner.name);

  enqueueCloudVote(winner.name, loser.name)
    .then((cloudSaved) => {
      if (!cloudSaved) {
        setStatus(t('errors.cloudVote'));
        return;
      }
      if (dom.ratingPanel && !dom.ratingPanel.hidden) {
        // If the table was still loading, fetch it as soon as the vote is
        // saved. Otherwise this confirms the optimistic on-screen update.
        loadGlobalRating({ silent: ratingUpdatedInstantly });
      }
    })
    .catch((error) => {
      console.error('[FACEBATTLE] Ошибка записи голоса через Tatnet API:', error);
      setStatus(t('errors.cloudVote'));
    });
}

function makeRankAvatar(player) {
  if (player.photo) {
    const image = document.createElement('img');
    image.className = 'rank-avatar rank-photo';
    image.src = getOptimizedPhotoUrl(player.photo, RANK_PHOTO_WIDTH);
    image.alt = t('battle.photoAlt', { name: player.name });
    image.loading = 'lazy';
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => {
      image.replaceWith(makeRankPlaceholder(player));
    }, { once: true });
    return image;
  }
  return makeRankPlaceholder(player);
}

function makeRankPlaceholder(player) {
  const avatar = makeElement('span', `rank-avatar avatar--${player.color}`, player.initials);
  avatar.setAttribute('aria-hidden', 'true');
  return avatar;
}

function openRating() {
  if (!state || !appReady || !dom.ratingPanel) return;
  lastFocusedElement = document.activeElement;
  dom.ratingPanel.hidden = false;
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
  document.body.style.overflow = 'hidden';
  dom.closeRating?.focus();
  loadGlobalRating();
}

function closeRating() {
  if (!dom.ratingPanel || dom.ratingPanel.hidden) return;
  dom.ratingPanel.hidden = true;
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  lastFocusedElement = null;
}

function openPolicy() {
  if (!dom.policyPanel) return;
  lastFocusedElement = document.activeElement;
  dom.policyPanel.hidden = false;
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
  document.body.style.overflow = 'hidden';
  dom.closePolicy?.focus();
}

function closePolicy() {
  if (!dom.policyPanel || dom.policyPanel.hidden) return;
  dom.policyPanel.hidden = true;
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  lastFocusedElement = null;
}

function scrollToFooter() {
  dom.siteFooter?.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function bindEvents() {
  dom.footerHint?.addEventListener('click', scrollToFooter);
  dom.ratingButtonTop?.addEventListener('click', openRating);
  dom.refreshGlobalRating?.addEventListener('click', loadGlobalRating);
  dom.closeRating?.addEventListener('click', closeRating);
  dom.closeRatingBottom?.addEventListener('click', closeRating);
  dom.policyLink?.addEventListener('click', (event) => {
    event.preventDefault();
    openPolicy();
  });
  dom.closePolicy?.addEventListener('click', closePolicy);
  dom.closePolicyBottom?.addEventListener('click', closePolicy);
  dom.ratingPanel?.addEventListener('click', (event) => {
    if (event.target === dom.ratingPanel) closeRating();
  });
  dom.policyPanel?.addEventListener('click', (event) => {
    if (event.target === dom.policyPanel) closePolicy();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dom.policyPanel && !dom.policyPanel.hidden) closePolicy();
    else if (event.key === 'Escape' && dom.ratingPanel && !dom.ratingPanel.hidden) closeRating();
    trapRatingFocus(event);
    trapPolicyFocus(event);
  });
}

function reportUnexpectedError(label, error) {
  console.error(`[FACEBATTLE] ${label}:`, error);
  if (appReady) setStatus(t('errors.load'));
}

window.addEventListener('error', (event) => {
  // Resource failures (for example, a photo CDN timeout) are handled by
  // the individual image fallback and must not replace the vote status.
  if (event.target && event.target !== window) return;
  reportUnexpectedError('Непредвиденная ошибка интерфейса', event.error || event.message);
});
window.addEventListener('unhandledrejection', (event) => {
  reportUnexpectedError('Непредвиденная ошибка запроса', event.reason);
});

async function boot() {
  bindEvents();
  setAppBusy(true);
  try {
    state = makeFreshState();
    appReady = true;
    renderBattle();
    setStatus(t('battle.prompt'));
  } finally {
    setAppBusy(false);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  boot().catch(() => setStatus(t('errors.load')));
});
