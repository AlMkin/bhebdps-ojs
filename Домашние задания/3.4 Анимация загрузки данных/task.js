(() => {
  const API_URL = 'https://students.netoservices.ru/nestjs-backend/slow-get-courses';
  const CACHE_KEY = 'currencyRates';
  const ITEMS_SELECTOR = '#items';
  const LOADER_SELECTOR = '#loader';
  const ACTIVE_CLASS = 'loader_active';
  const CURRENCY_LABEL = 'руб.';

  function getCachedRates() {
    try {
      const cachedData = localStorage.getItem(CACHE_KEY);

      if (!cachedData) {
        return null;
      }

      const parsed = JSON.parse(cachedData);

      return Array.isArray(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function saveRatesToCache(rates) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(rates));
    } catch (error) {
      console.error(error);
    }
  }

  function createItemElement(rate) {
    const item = document.createElement('div');
    item.classList.add('item');

    const code = document.createElement('div');
    code.classList.add('item__code');
    code.textContent = rate.CharCode;

    const value = document.createElement('div');
    value.classList.add('item__value');
    value.textContent = rate.Value;

    const currency = document.createElement('div');
    currency.classList.add('item__currency');
    currency.textContent = CURRENCY_LABEL;

    item.append(code, value, currency);

    return item;
  }

  function renderRates(rates) {
    const items = document.querySelector(ITEMS_SELECTOR);

    if (!items) {
      return;
    }

    const fragment = document.createDocumentFragment();

    rates.forEach((rate) => fragment.append(createItemElement(rate)));

    items.replaceChildren(fragment);
  }

  function hideLoader() {
    const loader = document.querySelector(LOADER_SELECTOR);

    if (loader) {
      loader.classList.remove(ACTIVE_CLASS);
    }
  }

  function extractRates(data) {
    const valute = data && data.response && data.response.Valute;

    return valute ? Object.values(valute) : [];
  }

  async function loadRates() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Не удалось загрузить курс валют');
      }

      const data = await response.json();
      const rates = extractRates(data);

      if (rates.length === 0) {
        return;
      }

      renderRates(rates);
      saveRatesToCache(rates);
    } catch (error) {
      console.error(error);
    } finally {
      hideLoader();
    }
  }

  function init() {
    const cachedRates = getCachedRates();

    // Показываем данные прошлого запроса, пока грузятся свежие
    if (cachedRates) {
      renderRates(cachedRates);
    }

    loadRates();
  }

  init();
})();
