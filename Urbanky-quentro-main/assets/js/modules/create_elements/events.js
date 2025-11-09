import { $, $_cel } from '../../main.js';
import { advertisement } from '../../../__mocks__/advertisement.js';
import { slidingHero } from '../animations.js';
import { getDateExtensive } from '../utils/getDate.js';
import { useEventsData } from '../utils/hooks/useEventData.js';
import { getStars } from '../utils/hooks/user/useAssessment.js';
import { getLikes } from '../utils/hooks/user/useFavorite.js';
import { useUf } from '../utils/hooks/user/useUfState.js';
import { ctrlInfo, ctrlMenu, ctrlShoppingCart, ctrlStars, fastBuy, openMenu } from '../controls/controllerHome.js';

const { likes } = getLikes();

export function listEvents() {
  const list = [],
    events = useEventsData().events.filter(event => event.sponsorship && event).sort(({ event_name }) => event_name === 'Rock in Rio' ? -1 : 0),
    maxLength = advertisement.length > events.length ? advertisement.length : events.length,
    divider = advertisement.length < events.length ? advertisement.length : events.length,
    result = Number.isInteger(maxLength / divider) ? maxLength / divider - 1 : parseInt(maxLength / divider);

  let count = 0,
      pos = 0;

  (advertisement.length > events.length ? advertisement : events).forEach(item => {
      if (count === result) {
        if (divider > pos) {
          list.push((advertisement.length < events.length ? advertisement : events)[pos]);
          count = 0;
          pos++;
        }
      }

    list.push(item);
    count++;
  });

  return list;
}

// add slides
export function addHeroSlider(events) {
  const contentEl = $('.hero .list');

  events.forEach(event => {
    const addedEl = $_cel('li'),
            content = $_cel('div'),
              banner = $_cel('div'),
                icons = $_cel('div'),
                open = $_cel('div'),
                icoOpen = $_cel('i'),
                listIcons = $_cel('div'),

              shop = $_cel('div'),
                btnShop = $_cel('button'),
                icoCart = $_cel('i'),

              end = $_cel('div'),
                sponsored = $_cel('div'),
                rating = $_cel('div'),
                more = $_cel('div'),
                  icoMore = $_cel('i'),
                  info = $_cel('div'),
                    title = $_cel('div'),
                      name = $_cel('h3'),
                      slogan = $_cel('h4');

    icoMore.onclick = ctrlInfo;
    btnShop.onclick = ctrlShoppingCart;
    open.onclick = openMenu;

    icoCart.textContent = 'shopping_cart';
    icoMore.textContent = 'add_circle';
    name.textContent = event?.title || event?.event_name;
    slogan.textContent = event?.event_short_slogan || event?.description;

    banner.style.backgroundImage = `url(${event?.pictures?.slide_site || event?.banner})`;
    addedEl.setAttribute('event_id', event.id);

    content.classList.add('content');

    banner.classList.add('banner');
    icons.classList.add('icons');

    if (event.id !== events[0].id) icons.classList.add('disabled')

    open.classList.add('open');
    icoOpen.classList.add('fa-solid', 'fa-chevron-left');
    listIcons.classList.add('icon-list');

    shop.classList.add('shop-cart');
    btnShop.classList.add('btn', 'btn-cart');
    icoCart.classList.add('material-symbols-outlined');

    end.classList.add('end-slide');
    sponsored.classList.add('sponsored');
    rating.classList.add('rating');
    more.classList.add('more');
    info.classList.add('more-info');
    title.classList.add('title');
    name.classList.add('name');
    slogan.classList.add('slogan');
    icoMore.classList.add('material-symbols-outlined');

    // Create list icons
    for (let i = 0; i < 3; i++) {
      const ico = $_cel('div'),
        iAct = $_cel('i');

      ico.classList.add('ico', 'btn');
      iAct.classList.add('material-symbols-outlined');

      switch(i) {
        case 0:
          iAct.textContent = 'favorite';
          ico.classList.add('like');
          likes?.filter(like => like.event_id === event.id)[0] && ico.classList.add('active');
          break;

        case 1:
          iAct.textContent = 'share';
          ico.classList.add('share');
          break;

        default:
          iAct.textContent = 'bookmark';
          ico.classList.add('book');
          break;
      }

      ico.onclick = ctrlMenu;
      ico.appendChild(iAct);
      listIcons.appendChild(ico);
    }

    // Create stars
    for (let i = 0; i < 5; i++) {
      const star = $_cel('i');
      star.onclick = ctrlStars;
      star.textContent = 'star';
      star.classList.add('material-symbols-outlined');
      star.setAttribute('star', `${i}`);
      rating.appendChild(star);
    }

    addedEl.appendChild(content);

    content.appendChild(banner);
    content.appendChild(shop);
    content.appendChild(end);

    banner.appendChild(icons);
    icons.appendChild(open);
    icons.appendChild(listIcons);
    open.appendChild(icoOpen);
    
    shop.appendChild(btnShop);
    btnShop.appendChild(icoCart);
    
    end.appendChild(sponsored);
    end.appendChild(rating);
    end.appendChild(more);

    more.appendChild(icoMore);
    more.appendChild(info);

    info.appendChild(title);
    title.appendChild(name);
    title.appendChild(slogan);

    disabledEL(event, btnShop, sponsored);
    addBTNS(event, end, 'first');
    addInfo(event, info);

    contentEl.appendChild(addedEl);
  });

  for (let i = 0; i < 5; i++) {
    if (i < 3) {
      if (i < 1) contentEl.children[i].classList.add('act');
      else if (i < 2) contentEl.children[i].classList.add('next');
      else contentEl.children[i].classList.add('new-next');

    } else {
      if (i < 4) contentEl.children[contentEl.children.length - 1].classList.add('prev');
      else contentEl.children[contentEl.children.length - 1].classList.add('hide');

      contentEl.insertBefore(contentEl.children[contentEl.children.length - 1], contentEl.children[0]);
    }
  }

  slidingHero(contentEl);
}

export function addInfo(event, info) {
  if (event.category.includes('event')) {
    const content = $_cel('div'),
      dateInfo = $_cel('div'),
      iDate = $_cel('span'),
      infoDate = $_cel('div'),
      date = $_cel('h4'),
      hour = $_cel('p'),
      // ticketInfo = $_cel('div'),
      //   iTicket = $_cel('span'),
      //   infoTicket = $_cel('div'),
      //     dataTicket = $_cel('p'),
      //     plots = $_cel('p'),

      location = $_cel('div'),
      iLocale = $_cel('span'),
      infoLocale = $_cel('div'),
      locale = $_cel('h4'),
      cityState = $_cel('p'),
      indicative_age = $_cel('p');

    iDate.textContent = 'schedule';
    date.textContent = getDateExtensive(event?.event_date[0]?.begin_date);
    hour.textContent = `às ${event?.event_date[0]?.begin_date?.substr(11, 5)}h`;

    // iTicket.innerHTML = 'confirmation_number';
    // plots.innerHTML = 'em até 12x'
    // dataTicket.innerHTML = `Ingressos a partir de <span>${(event?.event_ticket[0]?.price || 0).toLocaleString('pt-BR', localeString)}</span>`;

    iLocale.textContent = 'location_on';
    cityState.textContent = `${event.event_address.city}/${useUf(event.event_address.state)}`;
    locale.textContent = event.event_address.complement;

    indicative_age.innerHTML = `<span>Classificação: </span>${event.indicative_age} anos`;

    content.classList.add('content-data');

    dateInfo.classList.add('data');
    iDate.classList.add('material-symbols-outlined');
    infoDate.classList.add('data-info');

    // ticketInfo.classList.add('data');
    // iTicket.classList.add('material-symbols-outlined');
    // infoTicket.classList.add('data-info');

    location.classList.add('data');
    iLocale.classList.add('material-symbols-outlined');
    infoLocale.classList.add('data-info');

    indicative_age.classList.add('indicative-age');

    dateInfo.appendChild(iDate);
    dateInfo.appendChild(infoDate);

    infoDate.appendChild(date);
    infoDate.appendChild(hour);

    // ticketInfo.appendChild(iTicket);
    // ticketInfo.appendChild(infoTicket);

    // infoTicket.appendChild(dataTicket);
    // infoTicket.appendChild(plots);

    location.appendChild(iLocale);
    location.appendChild(infoLocale);

    infoLocale.appendChild(locale);
    infoLocale.appendChild(cityState);

    content.appendChild(dateInfo);
    // content.appendChild(ticketInfo);
    content.appendChild(location);

    info.appendChild(content);
    info.appendChild(indicative_age);
  }
}

export function checkStars(element) {
  const { stars } = getStars(),
    { likes } = getLikes();

  for (let i = 0; i < stars.length; i++) {
    if (element.getAttribute('event_id') === stars[i].event_id) {
      const rating = element.lastElementChild.lastElementChild.previousElementSibling,
        currentIndex = rating.children.length - stars[i].assessment;

      for (let index = rating.children.length; index > 0; index--)
        currentIndex < index &&
          rating.children[index - 1].classList.add('active');

      break;
    }
  }

  for (let i = 0; i < likes.length; i++) {
    if (likes[i].event_id === element.getAttribute('event_id')) {
      element.children[0].children[0].children[1].children[0].children[0].classList.add('active');
      break;
    }
  }
}

export function disabledEL(event, btn, addedEl) {
  if (event.category.includes('advertisement')) {
    addedEl.textContent = 'PATROCINADO';
    
    if (!event?.setting?.has_payment) {
      btn?.setAttribute('disabled', '');
      btn.innerHTML = '<underline>U</underline>';
    }
  }
}

export function addBTNS(event, element, order) {
  const btns = $_cel('div');

  btns.classList.add('networks-product');
  addNetwork(event, btns);

  if (event?.title?.toLowerCase()?.includes('cardblack') || event?.setting?.has_payment) {
    const productBTN = $_cel('a');

    if (event.category.includes('product')) productBTN.textContent = 'Peça já';
    else {
      productBTN.onclick = fastBuy;
      productBTN.textContent = 'Compre já';
    }

    productBTN.classList.add('btn', 'product-btn');
    btns.appendChild(productBTN);
  }

  if (order !== 'first') element.appendChild(btns);
  else element.insertBefore(btns, element.firstChild);
}

export function addNetwork(event, element) {
  const networks = $_cel('div'),
    links = ['spotify', 'tiktok', 'instagram', 'youtube'];

  links.forEach((item) => {
    const anchor = $_cel('a');

    anchor.classList.add('btn', 'fa-brands');

    if (event?.know_more) {
      for (let field in event?.know_more) {
        if (field === item) {
          if (event.know_more[field] !== '') {
            anchor.href = event.know_more[field];
            anchor.classList.add('fa-brands', `fa-${field}`, 'btn');
            networks.appendChild(anchor);
          } else {
            if (item === 'tiktok') {
              anchor.href = 'https://www.tiktok.com/@urbanky';
              anchor.classList.add('fa-brands', 'fa-tiktok', 'btn');
              networks.appendChild(anchor);
            } else if (item === 'instagram') {
              anchor.href = 'https://www.instagram.com/urbanky.com.vc';
              anchor.classList.add('fa-brands', 'fa-instagram', 'btn');
              networks.appendChild(anchor);
            }
          }
        } else socialMedia(item);
      }
    } else socialMedia(item);

    if (!anchor.classList.contains('fa-youtube')) anchor.target = '_blank';
    else {
      anchor.classList.add('uplay');
      anchor.removeAttribute('href');
    }

    function socialMedia(item) {
      if (item === 'tiktok') {
        anchor.href = 'https://www.tiktok.com/@urbanky';
        anchor.classList.add('fa-brands', 'fa-tiktok', 'btn');
        networks.appendChild(anchor);
      } else if (item === 'instagram') {
        anchor.href = 'https://www.instagram.com/urbanky.com.vc';
        anchor.classList.add('fa-brands', 'fa-instagram', 'btn');
        networks.appendChild(anchor);
      }
    }
  });

  networks.classList.add('networks');
  element.appendChild(networks);
}