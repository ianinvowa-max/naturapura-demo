const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const newsletter = document.querySelector('.newsletter form');
const cartKey = 'naturapura-cart';
const favoriteKey = 'naturapura-favorite';

if (!document.querySelector('link[href="/cart.css"]')) {
  const cartStyles = document.createElement('link');
  cartStyles.rel = 'stylesheet';
  cartStyles.href = '/cart.css';
  document.head.append(cartStyles);
}

if (!document.querySelector('link[href="/design.css"]')) {
  const designStyles = document.createElement('link');
  designStyles.rel = 'stylesheet';
  designStyles.href = '/design.css';
  document.head.append(designStyles);
}

if (!document.querySelector('link[href="/mega-menu.css"]')) {
  const megaMenuStyles = document.createElement('link');
  megaMenuStyles.rel = 'stylesheet';
  megaMenuStyles.href = '/mega-menu.css';
  document.head.append(megaMenuStyles);
}

if (!document.querySelector('link[href^="/header-layout.css"]')) {
  const headerLayoutStyles = document.createElement('link');
  headerLayoutStyles.rel = 'stylesheet';
  headerLayoutStyles.href = '/header-layout.css?v=2';
  document.head.append(headerLayoutStyles);
}

if (!document.querySelector('link[href="/organic-theme.css"]')) {
  const organicThemeStyles = document.createElement('link');
  organicThemeStyles.rel = 'stylesheet';
  organicThemeStyles.href = '/organic-theme.css';
  document.head.append(organicThemeStyles);
}

if (!document.querySelector('link[href="/redesign.css"]')) {
  const redesignStyles = document.createElement('link');
  redesignStyles.rel = 'stylesheet';
  redesignStyles.href = '/redesign.css';
  document.head.append(redesignStyles);
}

if (!document.querySelector('link[href="/responsive-fixes.css"]')) {
  const responsiveFixes = document.createElement('link');
  responsiveFixes.rel = 'stylesheet';
  responsiveFixes.href = '/responsive-fixes.css';
  document.head.append(responsiveFixes);
}


document.querySelector('.hero-content')?.remove();

const getCart = () => {
  try { return JSON.parse(localStorage.getItem(cartKey)) || []; } catch { return []; }
};
const saveCart = cart => localStorage.setItem(cartKey, JSON.stringify(cart));
const getFavorites = () => {
  try { return JSON.parse(localStorage.getItem(favoriteKey)) || []; } catch { return []; }
};
const saveFavorites = favorites => localStorage.setItem(favoriteKey, JSON.stringify(favorites));
const priceNumber = value => Number(String(value).replace(/[^0-9]/g, '')) || 0;
const updateCartCount = () => {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.actions b').forEach(badge => { badge.textContent = count; });
};
const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2.2"></circle><path d="m15 15 4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path></svg>';
const cartIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8h13l-1 11H6.5l-1-11Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M8.5 8V6.2a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>';

document.querySelectorAll('.actions').forEach(actions => {
  const buttons = actions.querySelectorAll('button');
  const search = buttons[0];
  const cart = buttons[buttons.length - 1];
  if (buttons.length > 2) buttons[1].remove();
  if (search) {
    search.innerHTML = searchIcon;
    search.setAttribute('aria-label', 'Поиск');
    search.style.cssText = 'width:30px;height:30px;padding:2px;color:#30352e;display:grid;place-items:center';
    search.querySelector('svg').style.cssText = 'width:25px;height:25px;display:block';
  }
  if (cart) {
    cart.innerHTML = `${cartIcon}<b style="position:absolute;right:-8px;top:-7px">0</b>`;
    cart.setAttribute('aria-label', 'Корзина');
    cart.style.cssText = 'position:relative;width:30px;height:30px;padding:1px;color:#30352e;display:grid;place-items:center';
    cart.querySelector('svg').style.cssText = 'width:26px;height:26px;display:block';
  }
});
const addToCart = product => {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart(cart);
  updateCartCount();
};

if (menuButton && mobileNav) menuButton.addEventListener('click', () => mobileNav.classList.toggle('open'));
if (newsletter) newsletter.addEventListener('submit', event => {
  event.preventDefault();
  newsletter.reset();
  alert('Спасибо за подписку!');
});

document.querySelectorAll('.catalog-card, .gift-card, .product-grid article').forEach(card => {
  if (card.querySelector('.add-to-cart')) return;
  const title = card.querySelector('h3')?.textContent.trim();
  const price = card.querySelector('p')?.textContent.trim();
  const image = card.querySelector('img')?.src;
  if (!title || !price || !image) return;
  const button = document.createElement('button');
  button.className = 'add-to-cart';
  button.type = 'button';
  button.textContent = 'В корзину';
  button.addEventListener('click', () => {
    addToCart({ id: `${title}-${price}`, title, price, image });
    button.textContent = 'Добавлено';
    button.classList.add('added');
    setTimeout(() => { button.textContent = 'В корзину'; button.classList.remove('added'); }, 1000);
  });
  card.append(button);
});

document.querySelectorAll('[data-cart-product]').forEach(button => {
  button.addEventListener('click', () => {
    const { title, price, image } = button.dataset;
    addToCart({ id: `${title}-${price}`, title, price, image });
    button.textContent = 'Добавлено';
    setTimeout(() => { button.textContent = 'В корзину'; }, 1000);
  });
});

document.querySelectorAll('.catalog-card, .gift-card, .product-grid article').forEach(card => {
  const title = card.querySelector('h3')?.textContent.trim();
  const price = card.querySelector('p')?.textContent.trim();
  const image = card.querySelector('img')?.src;
  if (!title || !price || !image) return;
  const target = title === 'Комбинезон на молнии с принтом'
    ? '/catalog/product/kombinezon-na-molnii-s-printom/'
    : `/product/?${new URLSearchParams({ title, price, image })}`;
  card.style.cursor = 'pointer';
  card.addEventListener('click', event => {
    if (!event.target.closest('button')) window.location.href = target;
  });
  const favoriteButton = card.querySelector('.image button');
  if (favoriteButton) {
    favoriteButton.addEventListener('click', () => {
      const favorites = getFavorites();
      const index = favorites.findIndex(item => item.id === `${title}-${price}`);
      if (index === -1) {
        favorites.push({ id: `${title}-${price}`, title, price, image });
        favoriteButton.textContent = '♥';
      } else {
        favorites.splice(index, 1);
        favoriteButton.textContent = '♡';
      }
      saveFavorites(favorites);
    });
  }
});

document.querySelectorAll('.actions button:last-child').forEach(button => {
  button.addEventListener('click', () => { window.location.href = '/cart/'; });
});

const cartContent = document.querySelector('#cart-content');
const renderCart = () => {
  if (!cartContent) return;
  const cart = getCart();
  if (!cart.length) {
    cartContent.innerHTML = '<p class="cart-empty">Ваша корзина пока пуста. <a href="/catalog/">Перейти в каталог</a></p>';
    return;
  }
  const total = cart.reduce((sum, item) => sum + priceNumber(item.price) * item.quantity, 0);
  cartContent.innerHTML = `<div class="cart-layout"><section>${cart.map(item => `<article class="cart-line"><img src="${item.image}" alt="${item.title}"><div><h2>${item.title}</h2><p>${item.price}</p><div class="cart-quantity"><button data-cart-action="decrease" data-id="${item.id}">−</button><span>${item.quantity}</span><button data-cart-action="increase" data-id="${item.id}">+</button></div></div><button class="cart-remove" data-cart-action="remove" data-id="${item.id}">Удалить</button></article>`).join('')}</section><aside class="cart-summary"><h2>Ваш заказ</h2><div class="cart-total"><span>Итого</span><strong>${total.toLocaleString('ru-RU')} ₽</strong></div><button class="checkout" type="button">Оформить заказ</button></aside></div>`;
};

if (cartContent) {
  renderCart();
  cartContent.addEventListener('click', event => {
    if (event.target.closest('.checkout')) {
      window.location.href = '/checkout/';
      return;
    }
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;
    const cart = getCart();
    const item = cart.find(product => product.id === button.dataset.id);
    if (!item) return;
    if (button.dataset.cartAction === 'increase') item.quantity += 1;
    if (button.dataset.cartAction === 'decrease') item.quantity -= 1;
    const nextCart = button.dataset.cartAction === 'remove' || item.quantity < 1 ? cart.filter(product => product.id !== item.id) : cart;
    saveCart(nextCart);
    updateCartCount();
    renderCart();
  });
}

updateCartCount();

const demoProducts = [
  { id: 'kombinezon', title: 'Комбинезон на молнии с принтом', price: '8 790 ₽', image: 'https://naturapura.ru/media/cache/b1/52/b152205067c5e8a82ac5025bbce877dc.jpg' },
  { id: 'mini', title: 'Комбинезон Мини', price: '4 490 ₽', image: 'https://naturapura.ru/media/cache/e9/8c/e98c01b9d925f8e991c2d04a22a4e34a.jpg' },
  { id: 'socks', title: 'Набор носков тонких', price: '1 290 ₽', image: 'https://naturapura.ru/media/cache/87/78/8778720871227b68b9308d897c30acff.jpg' },
  { id: 'hat', title: 'Шапочка базовая', price: '1 590 ₽', image: 'https://naturapura.ru/media/cache/e8/37/e8373080fe890eb6aab40bbb9129d988.jpg' },
  { id: 'towel', title: 'Полотенце с кроликами', price: '3 990 ₽', image: 'https://naturapura.ru/media/cache/19/19/1919ed372f37888a3124d998b963f8dc.jpg' },
  { id: 'dress', title: 'Платье с воротником', price: '9 390 ₽', image: 'https://naturapura.ru/media/cache/b0/51/b0513660dc27e68f2de2c9d4f4c3662a.jpg' },
  { id: 'blanket', title: 'Плед именной', price: '11 990 ₽', image: 'https://naturapura.ru/media/cache/95/13/95134e50eb93069c2a0b05a448319a77.jpg' },
  { id: 'diamond', title: 'Набор DIAMOND', price: '64 690 ₽', image: 'https://naturapura.ru/media/cache/d7/1e/d71e9b9e881cd9a2711042695c21c5e6.jpg' }
];
const productPath = product => product.title === 'Комбинезон на молнии с принтом'
  ? '/catalog/product/kombinezon-na-molnii-s-printom/'
  : `/product/?${new URLSearchParams(product)}`;
const demoCard = product => `<article class="demo-card" data-demo-id="${product.id}"><img src="${product.image}" alt="${product.title}"><h2>${product.title}</h2><p>${product.price}</p><button type="button" data-demo-action="open">Подробнее</button><button type="button" data-demo-action="cart">В корзину</button></article>`;
const bindDemoCards = container => {
  container.querySelectorAll('.demo-card').forEach(card => {
    const product = demoProducts.find(item => item.id === card.dataset.demoId) || getFavorites().find(item => item.id === card.dataset.demoId);
    if (!product) return;
    card.addEventListener('click', event => {
      const action = event.target.closest('[data-demo-action]')?.dataset.demoAction;
      if (action === 'cart') {
        addToCart(product);
        event.target.textContent = 'Добавлено';
        setTimeout(() => { event.target.textContent = 'В корзину'; }, 1000);
      } else if (action === 'open') window.location.href = productPath(product);
    });
  });
};

const searchForm = document.querySelector('#search-form');
if (searchForm) {
  const input = document.querySelector('#search-input');
  const result = document.querySelector('#search-results');
  const caption = document.querySelector('#search-caption');
  const renderSearch = query => {
    const normalized = query.trim().toLocaleLowerCase('ru');
    const products = normalized ? demoProducts.filter(product => product.title.toLocaleLowerCase('ru').includes(normalized)) : demoProducts;
    caption.textContent = normalized ? `Найдено: ${products.length}` : 'Популярные товары';
    result.innerHTML = products.length ? products.map(demoCard).join('') : '<p>По вашему запросу ничего не найдено.</p>';
    bindDemoCards(result);
  };
  input.value = new URLSearchParams(location.search).get('q') || '';
  renderSearch(input.value);
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    history.replaceState(null, '', `/search/?q=${encodeURIComponent(input.value)}`);
    renderSearch(input.value);
  });
}

const favoriteContent = document.querySelector('#favorite-content');
if (favoriteContent) {
  const renderFavorites = () => {
    const favorites = getFavorites();
    favoriteContent.innerHTML = favorites.length ? favorites.map(demoCard).join('') : '<p class="cart-empty">В избранном пока нет товаров. <a href="/catalog/">Перейти в каталог</a></p>';
    bindDemoCards(favoriteContent);
    favoriteContent.querySelectorAll('.demo-card').forEach(card => {
      const remove = document.createElement('button');
      remove.className = 'favorite-remove';
      remove.textContent = 'Удалить из избранного';
      remove.addEventListener('click', () => {
        saveFavorites(getFavorites().filter(item => item.id !== card.dataset.demoId));
        renderFavorites();
      });
      card.append(remove);
    });
  };
  renderFavorites();
}

const checkoutContent = document.querySelector('#checkout-content');
if (checkoutContent) {
  const renderCheckout = () => {
    const cart = getCart();
    if (!cart.length) {
      checkoutContent.innerHTML = '<p class="cart-empty">Корзина пуста. <a href="/catalog/">Перейти в каталог</a></p>';
      return;
    }
    const total = cart.reduce((sum, item) => sum + priceNumber(item.price) * item.quantity, 0);
    checkoutContent.innerHTML = `<div class="checkout-layout"><form id="checkout-form" class="checkout-form"><h2>Контактные данные</h2><label>Имя и фамилия<input required name="name" autocomplete="name"></label><label>Телефон<input required name="phone" type="tel" placeholder="+7 (___) ___-__-__" autocomplete="tel"></label><label>E-mail<input required name="email" type="email" autocomplete="email"></label><h2>Доставка</h2><label class="checkout-radio"><input required type="radio" name="delivery" value="courier" checked>Курьером по Ростову-на-Дону</label><label class="checkout-radio"><input type="radio" name="delivery" value="pickup">Самовывоз: Красноармейская улица, 222</label><label>Адрес доставки<input name="address" placeholder="Улица, дом, квартира"></label><h2>Оплата</h2><label class="checkout-radio"><input required type="radio" name="payment" value="online" checked>Картой онлайн</label><label class="checkout-radio"><input type="radio" name="payment" value="cash">При получении</label><label>Комментарий к заказу<textarea name="comment"></textarea></label><button class="checkout" type="submit">Подтвердить заказ</button></form><aside class="checkout-summary"><h2>Ваш заказ</h2>${cart.map(item => `<div class="checkout-summary-item"><span>${item.title} × ${item.quantity}</span><span>${(priceNumber(item.price) * item.quantity).toLocaleString('ru-RU')} ₽</span></div>`).join('')}<div class="checkout-total"><span>Итого</span><strong>${total.toLocaleString('ru-RU')} ₽</strong></div></aside></div>`;
    document.querySelector('#checkout-form').addEventListener('submit', event => {
      event.preventDefault();
      localStorage.setItem('naturapura-last-order', JSON.stringify({ createdAt: new Date().toISOString(), items: cart, total }));
      saveCart([]);
      updateCartCount();
      checkoutContent.innerHTML = '<section class="demo-success"><h2>Спасибо за заказ!</h2><p>Заказ принят в демонстрационном режиме. Мы свяжемся с вами по указанному номеру для подтверждения.</p><a class="button dark" href="/catalog/">Продолжить покупки</a></section>';
    });
  };
  renderCheckout();
}

const catalogFilter = document.querySelector('.catalog-filter');
const catalogGrid = document.querySelector('.catalog-grid');
if (catalogFilter && catalogGrid && window.location.pathname === '/catalog/') {
  const cards = [...catalogGrid.querySelectorAll('.catalog-card')];
  let mobileCategorySelect;
  const notice = document.createElement('p');
  notice.style.cssText = 'display:none;grid-column:1/-1;margin:25px 0;color:#818181;font-size:15px';
  notice.textContent = 'В этой категории товары скоро появятся.';
  catalogGrid.append(notice);
  const matchesCategory = (title, category) => {
    const name = title.toLocaleLowerCase('ru');
    const categories = {
      'Бестселлеры': true,
      'Новая коллекция': name.includes('комбинезон') || name.includes('шорты') || name.includes('туника'),
      'Одежда': name.includes('комбинезон') || name.includes('шорты') || name.includes('туника'),
      'Аксессуары': name.includes('шап') || name.includes('вышивк'),
      'Для сна': false,
      'Для купания': false,
      'Именные изделия': name.includes('вышивк')
    };
    return categories[category] || false;
  };
  const activateCategory = category => {
    let visible = 0;
    cards.forEach(card => {
      const title = card.querySelector('h3')?.textContent || '';
      const show = matchesCategory(title, category);
      card.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    notice.style.display = visible ? 'none' : 'block';
    if (mobileCategorySelect) mobileCategorySelect.value = category;
    catalogFilter.querySelectorAll('a').forEach(link => {
      const active = link.textContent.trim() === category;
      link.setAttribute('aria-pressed', String(active));
      link.style.cssText = active
        ? 'color:#677062;font-weight:600;padding-left:8px'
        : 'color:#333333;font-weight:400;padding-left:0';
    });
  };
  catalogFilter.querySelectorAll('a').forEach(link => {
    const category = link.textContent.trim();
    link.href = '#catalog-results';
    link.setAttribute('role', 'button');
    link.addEventListener('click', event => {
      event.preventDefault();
      activateCategory(category);
    });
  });
  mobileCategorySelect = document.createElement('select');
  mobileCategorySelect.setAttribute('aria-label', 'Категория товаров');
  mobileCategorySelect.style.cssText = 'display:none;width:100%;margin:0 0 24px;padding:13px;border:1px solid #d5d9d2;background:#fff;color:#333;font:15px Gilroy,Arial,sans-serif';
  mobileCategorySelect.innerHTML = [...catalogFilter.querySelectorAll('a')].map(link => `<option value="${link.textContent.trim()}">${link.textContent.trim()}</option>`).join('');
  mobileCategorySelect.addEventListener('change', () => activateCategory(mobileCategorySelect.value));
  catalogGrid.before(mobileCategorySelect);
  const syncMobileCategorySelect = () => { mobileCategorySelect.style.display = window.innerWidth <= 800 ? 'block' : 'none'; };
  syncMobileCategorySelect();
  window.addEventListener('resize', syncMobileCategorySelect);
  catalogGrid.id = 'catalog-results';
  activateCategory('Бестселлеры');
}

const destinationByLabel = {
  'Доставка и оплата': '/delivery/',
  'Возврат': '/return/'
};
document.querySelectorAll('a[href="#"]').forEach(link => {
  const destination = destinationByLabel[link.textContent.trim()];
  if (destination) link.href = destination;
});

document.querySelectorAll('.messengers a').forEach((link, index) => {
  const destinations = ['https://t.me/naturapura_rus', 'https://wa.me/77777777777', 'https://max.ru'];
  link.href = destinations[index];
  link.target = '_blank';
  link.rel = 'noreferrer';
});

const giftAnchors = document.querySelector('.gift-anchors');
if (giftAnchors && window.location.pathname === '/gift/') {
  const extraGifts = [
    { id: 'photo', heading: 'На первую фотосессию', title: 'Мягкая игрушка Мишка именной', price: '6 290 ₽', image: 'https://naturapura.ru/media/cache/71/3a/713aecaeebc263983250f622d31999db.jpg' },
    { id: 'holiday', heading: 'На праздник', title: 'Песочник вязаный с рисунком «косы»', price: '10 190 ₽', image: 'https://naturapura.ru/media/cache/3d/98/3d9827a19333d684958185e573ea1cd8.jpg' }
  ];
  const main = giftAnchors.closest('.page-main');
  extraGifts.forEach(product => {
    if (document.getElementById(product.id)) return;
    const section = document.createElement('section');
    section.className = 'gift-section';
    section.id = product.id;
    section.innerHTML = `<h2>${product.heading}</h2><div class="gift-grid"><article class="gift-card"><img src="${product.image}" alt="${product.title}"><h3>${product.title}</h3><p>${product.price}</p><button class="add-to-cart" type="button">В корзину</button></article></div>`;
    const addButton = section.querySelector('.add-to-cart');
    addButton.addEventListener('click', () => {
      addToCart({ id: `${product.title}-${product.price}`, title: product.title, price: product.price, image: product.image });
      addButton.textContent = 'Добавлено';
      setTimeout(() => { addButton.textContent = 'В корзину'; }, 1000);
    });
    main.append(section);
  });
}

document.querySelectorAll('.header').forEach(header => {
  const catalogLink = [...header.querySelectorAll('.nav a')].find(link => link.textContent.trim() === 'Каталог');
  if (!catalogLink || header.querySelector('.catalog-mega-menu')) return;
  const menu = document.createElement('nav');
  menu.className = 'catalog-mega-menu';
  menu.id = 'catalog-mega-menu';
  menu.setAttribute('aria-label', 'Категории каталога');
  menu.innerHTML = `<div class="catalog-mega-menu__column"><a href="/catalog/" class="mega-heading">Подарочные сертификаты</a><a href="/catalog/" class="mega-highlight">Бестселлеры</a><a href="/catalog/" class="mega-highlight">NEW</a><a href="/catalog/" class="mega-highlight">SALE</a><a href="/catalog/">Gift box для мам</a><a href="/catalog/" class="mega-highlight">Именные изделия</a><a href="/catalog/" class="mega-highlight">Для торжества</a><a href="/catalog/">Игрушки</a><a href="/catalog/">Для маловесных детей</a><a href="/catalog/">Для крещения</a><a href="/catalog/">Для дома</a><a href="/catalog/">Коллекция из шерсти мериноса</a></div><div class="catalog-mega-menu__column"><a href="/catalog/" class="mega-heading">Одежда</a><a href="/catalog/">Боди</a><a href="/catalog/" class="mega-highlight">Комбинезоны</a><a href="/catalog/">Куртки</a><a href="/catalog/">Наборы и комплекты</a><a href="/catalog/">Песочники</a><a href="/catalog/">Платья</a><a href="/catalog/">Рубашки, свитеры и футболки</a><a href="/catalog/">Штанишки</a></div><div class="catalog-mega-menu__column"><a href="/catalog/" class="mega-heading">Аксессуары</a><a href="/catalog/">Для путешествий и поездок</a><a href="/catalog/">Носки и колготки</a><a href="/catalog/">Панамы</a><a href="/catalog/">Пеленки</a><a href="/catalog/">Перчатки и шарфы</a><a href="/catalog/">Пинетки</a><a href="/catalog/">Повязки и заколки</a><a href="/catalog/">Пустышки, держатели, контейнеры</a><a href="/catalog/">Сумки и рюкзаки</a><a href="/catalog/" class="mega-highlight">Шапки</a></div><div class="catalog-mega-menu__column"><a href="/catalog/" class="mega-heading">Для сна</a><a href="/catalog/">Кроватки, люльки, мебель</a><a href="/catalog/" class="mega-highlight">Пледы, одеяла, бортики</a><a href="/catalog/">Постельное белье</a><a href="/catalog/">Спальные мешки</a><span class="mega-spacer"></span><a href="/catalog/" class="mega-heading">Для купания</a><a href="/catalog/">Полотенца</a><a href="/catalog/" class="mega-highlight">Халаты</a><span class="mega-spacer"></span><a href="/catalog/" class="mega-heading">Для кормления</a><a href="/catalog/">Нагрудники</a><a href="/catalog/">Посуда</a></div>`;
  header.append(menu);
  catalogLink.setAttribute('aria-haspopup', 'true');
  catalogLink.setAttribute('aria-expanded', 'false');
  catalogLink.setAttribute('aria-controls', menu.id);
  let closeTimer;
  const openMenu = () => {
    if (window.innerWidth <= 800) return;
    clearTimeout(closeTimer);
    menu.classList.add('open');
    catalogLink.setAttribute('aria-expanded', 'true');
  };
  const closeMenu = () => {
    menu.classList.remove('open');
    catalogLink.setAttribute('aria-expanded', 'false');
  };
  const scheduleClose = () => { closeTimer = setTimeout(closeMenu, 180); };
  catalogLink.addEventListener('mouseenter', openMenu);
  catalogLink.addEventListener('focus', openMenu);
  menu.addEventListener('mouseenter', openMenu);
  header.addEventListener('mouseleave', scheduleClose);
  menu.addEventListener('focusin', openMenu);
  menu.addEventListener('focusout', event => { if (!menu.contains(event.relatedTarget)) scheduleClose(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
});
