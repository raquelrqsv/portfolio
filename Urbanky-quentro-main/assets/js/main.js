
import { ctrl } from './modules/controllers.js';
import { getMonth, weekDay } from './modules/utils/getDate.js';
import { listEvents } from './modules/create_elements/events.js';
import { handleCartEvent, useCartListData } from './modules/utils/hooks/user/useShoppingCart.js';

const { cartList } = useCartListData();

export const starsList = sessionStorage.getItem('stars')
                         ? JSON.parse(sessionStorage.getItem('stars'))
                         : [],

             localeString = { style: 'currency', currency: 'BRL' },
             list = listEvents(),
             pathname = window.location.pathname.split('/')[window.location.pathname.split('/').length - 1],
             $ = selector => document.querySelector(selector),
             $_all = selector => document.querySelectorAll(selector),
             $_cel = tag => document.createElement(tag),
             compare = (id) => !!handleCartEvent(id);
ctrl();
// accordion();

window.addEventListener('resize', () => {
  const textearea = $('.contact .container .content .col .form form textarea');
  
  if (textearea) {
    if (window.innerWidth < 500) textearea.rows = 8;
    else textearea.rows = 4;
  }
});

// add menu shopping cart
export function constructCart(event) {
  const addedEl = $_cel('li'),
          banner = $_cel('div'),

          eInfo = $_cel('div'),
            eTitle = $_cel('div'),
            eName = $_cel('h3'),
            ePlace = $_cel('p'),
            cancel = $_cel('i'),
            
            info = $_cel('div'),
              eDate = $_cel('div'),
                day = $_cel('h4'),
                week = $_cel('p'),
                month = $_cel('p'),

              more = $_cel('div'),
                address = $_cel('div'),
                btn = $_cel('a');

  banner.classList.add('banner');
  eInfo.classList.add('event-info');
  eTitle.classList.add('title');
  eName.classList.add('event-name');
  cancel.classList.add('fa-solid', 'fa-trash', 'btn-cancel');
  info.classList.add('info');
  eDate.classList.add('event-date');
  month.classList.add('month');
  more.classList.add('more-info');
  address.classList.add('event-address');
  btn.classList.add('btn', 'btn-shop');

  addedEl.setAttribute('event_id', `${event.id}`);
  banner.style.backgroundImage = `url(${event.banner || event.pictures.slide_site})`;
  eName.innerHTML = event.event_name;
  ePlace.innerHTML = event.event_ticket[0].type.split(' ')[0];
  day.innerHTML = event.event_date.begin_date.substr(0, 2);
  week.innerHTML = weekDay(event.event_date.begin_date.substr(0, 10));
  month.innerHTML = getMonth(event.event_date);
  address.innerHTML = event?.address?.locale || event.event_address.complement;
  btn.innerHTML = 'comprar';
  btn.href = `./compra-de-evento.html?event_id=${event.id}`;

  if (cartList.length > 0) {
    const divider = $_cel('div'),
            firtDiv = $_cel('div'),
            lastDiv = $_cel('div');

    addedEl.appendChild(divider);
    divider.appendChild(firtDiv);
    divider.appendChild(lastDiv);
    divider.classList.add('divider');
  }

  addedEl.appendChild(banner);
  addedEl.appendChild(eInfo);

  eTitle.appendChild(eName);
  eTitle.appendChild(ePlace);

  eInfo.appendChild(eTitle);
  eInfo.appendChild(cancel);
  eInfo.appendChild(info);

  info.appendChild(eDate);
  info.appendChild(more);
  
  eDate.appendChild(week);
  eDate.appendChild(day);
  eDate.appendChild(month);

  more.appendChild(address);
  more.appendChild(btn);

  // addShopActive(event.id);
  $('nav .menu-cart ul').appendChild(addedEl);
}

// add information in the modal
export function addStages(event) {
  const modal = $('.voucher'),
        banner = modal.children[0].children[0].children[1],
        content = modal.children[0].children[0].children[2],
          title = $_cel('div'),
            name = $_cel('h3'),
            location = $_cel('div'),
            divider = $_cel('div'),
              first = $_cel('div'),
              last = $_cel('div'),

          place = $_cel('div'),
            date = $_cel('div'),
            stages = $_cel('div');

  banner.style.backgroundImage = `url(${event.banner || event.pictures.slide_site})`;
  name.innerHTML = event.title;
  location.innerHTML = `${event.event_adress.city}/${event.event_adress.state}`;
  place.id = event.id;
  date.innerHTML = `${event.info.date.day}/${getMonth(event.info.date.month)}/${event.info.date.year}`;

  event.info.ticket.places.forEach(item => {
    const stage = $_cel('div'),
            h3 = $_cel('h3'),
            btnAdd = $_cel('a'),
            btnConfirm = $_cel('a'),
            btnShop = $_cel('a');

    h3.innerHTML = item.place.type;
    btnAdd.innerHTML = compare(event.id) ? 'Remover' : 'Adicionar';
    btnConfirm.innerHTML = 'Comprar';
    btnShop.innerHTML = '<i class="material-symbols-outlined">shopping_cart</i>&nbsp;Carrinho';

    btnConfirm.href = `./compra-de-evento.html?event_id=${event.id}`;
    btnShop.href = './carrinho-de-compras.html';

    btnAdd.classList.add('btn', 'btn-action');
    btnConfirm.classList.add('btn', 'btn-action');
    btnShop.classList.add('btn', 'btn-action');
    stage.classList.add('stage');

    stage.appendChild(h3);
    stage.appendChild(btnAdd);
    stage.appendChild(btnConfirm);
    stage.appendChild(btnShop);

    stages.appendChild(stage);
    place.appendChild(stages);
  });
  
  title.classList.add('title');
  location.classList.add('location');
  divider.classList.add('divider');
  place.classList.add('place');
  date.classList.add('date-event');
  stages.classList.add('stages');
  
  title.appendChild(name);
  title.appendChild(location);
  title.appendChild(divider);

  divider.appendChild(first);
  divider.appendChild(last);

  place.insertBefore(date, place.children[0]);

  content.appendChild(title);
  content.appendChild(place);
}

export function protectPages() {
  switch (pathname) {
    case 'teste.html':
      logged && window.history.back();
      break;

    default: break;
  }
}