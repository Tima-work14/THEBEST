const SUPABASE_TIMEOUT_MS = 6000;
const SUPABASE_URL = 'https://16eb9f5403f450762012fb57ad2e9336.supa.tatnet.cloud';
const SUPABASE_ANON_KEY = 'sb_publishable_TOs0gLoLPl06jWgWjVwZZbQVaq8o';
const currentUser = 'Гость';

let supabaseClient = null;

function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  try {
    supabaseClient = window.supabase?.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) ?? null;
  } catch (error) {
    console.error('[FACEBATTLE] Не удалось инициализировать подключение к Tatnet:', error);
  }
  return supabaseClient;
}

function withTimeout(promise, timeoutMs, message = 'Request timed out') {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timeoutId));
}

export function isTatnetReady() {
  return Boolean(getSupabaseClient());
}

async function saveVoteToTatnet(winnerName, loserName) {
  const client = getSupabaseClient();
  if (!client) {
    console.error('[FACEBATTLE] Tatnet API не загрузился. Голос не сохранён.');
    return false;
  }

  try {
    const { error } = await withTimeout(
      client
        .from('votes')
        .insert([{
          voter_name: currentUser,
          winner_name: winnerName,
          loser_name: loserName,
        }]),
      SUPABASE_TIMEOUT_MS,
      'Vote request timed out',
    );
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('[FACEBATTLE] Не удалось сохранить голос через Tatnet API:', error);
    return false;
  }
}

let cloudVoteQueue = Promise.resolve();

export function enqueueCloudVote(winnerName, loserName) {
  const request = cloudVoteQueue.then(
    () => saveVoteToTatnet(winnerName, loserName),
    () => saveVoteToTatnet(winnerName, loserName),
  );
  cloudVoteQueue = request.catch(() => false);
  return request;
}

export async function loadAllWinnerVotes() {
  const client = getSupabaseClient();
  if (!client) throw new Error('Tatnet API is not ready');

  const pageSize = 1000;
  const winsByName = new Map();
  let page = 0;

  while (true) {
    const from = page * pageSize;
    const { data, error } = await withTimeout(
      client.from('votes').select('winner_name').range(from, from + pageSize - 1),
      SUPABASE_TIMEOUT_MS,
      'Rating request timed out',
    );
    if (error) throw error;

    const rows = Array.isArray(data) ? data : [];
    rows.forEach((vote) => {
      const winnerName = String(vote?.winner_name || '').trim();
      if (winnerName) winsByName.set(winnerName, (winsByName.get(winnerName) || 0) + 1);
    });
    if (rows.length < pageSize) return winsByName;
    page += 1;
  }
}
