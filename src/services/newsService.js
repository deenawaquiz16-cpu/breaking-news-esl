const NEWS_CACHE_KEY = 'esl_daily_news_articles_v3';
const NEWS_CACHE_DATE_KEY = 'esl_daily_news_date_v3';

function getTodayKey() {
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const parts = Object.fromEntries(dateParts.map(part => [part.type, part.value]));

  return `${parts.year}-${parts.month}-${parts.day}`;
}

function readCachedArticles() {
  try {
    const cachedDate = localStorage.getItem(NEWS_CACHE_DATE_KEY);
    const cachedArticles = JSON.parse(localStorage.getItem(NEWS_CACHE_KEY) || '[]');
    if (cachedDate === getTodayKey() && Array.isArray(cachedArticles) && cachedArticles.length > 0) {
      return cachedArticles;
    }
  } catch {
    return null;
  }

  return null;
}

function writeCachedArticles(articles) {
  localStorage.setItem(NEWS_CACHE_DATE_KEY, getTodayKey());
  localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify(articles));
}

function normalizeArticles(payload) {
  if (!payload || !Array.isArray(payload.articles)) {
    throw new Error('The news response did not include articles.');
  }

  return payload.articles.filter(article => (
    article &&
    article.id &&
    article.title &&
    article.content &&
    Array.isArray(article.vocabulary) &&
    Array.isArray(article.vocabQuiz)
  ));
}

export async function getDailyNewsArticles({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cachedArticles = readCachedArticles();
    if (cachedArticles) {
      return {
        articles: cachedArticles,
        fromCache: true,
        source: 'Today\'s saved news'
      };
    }
  }

  const response = await fetch(`/api/news?refresh=${Date.now()}`, {
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      'Cache-Control': 'no-cache'
    }
  });

  if (!response.ok) {
    throw new Error(`News refresh failed (${response.status}).`);
  }

  const payload = await response.json();
  const articles = normalizeArticles(payload);

  if (articles.length === 0) {
    throw new Error('No usable news articles were returned.');
  }

  writeCachedArticles(articles);

  return {
    articles,
    fromCache: false,
    source: payload.source || 'Latest news feed',
    updatedAt: payload.updatedAt
  };
}
