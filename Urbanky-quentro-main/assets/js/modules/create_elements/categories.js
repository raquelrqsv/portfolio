import { $, $_all, $_cel } from '../../main.js';
import { useCartListData } from '../utils/hooks/user/useShoppingCart.js';
import { useUf } from '../utils/hooks/user/useUfState.js';
import { slindingCategories } from '../animations.js';
import { addNetwork, disabledEL } from './events.js';
import { getMonth, weekDay } from '../utils/getDate.js';
import { ctrlInfo, ctrlShoppingCart } from '../controls/controllerHome.js';

const { cartList } = useCartListData();

export function addSection(section, list, title) {
  const addedEl = $_cel('div'),
          container = $_cel('div'),
            wrapper = $_cel('div'),
              h1 = $_cel('h1'),
              divider = $_cel('div'),
                first = $_cel('div'),
                last = $_cel('div'),

              slider = $_cel('div');

  addedEl.classList.add(section);
  container.classList.add('container');
  wrapper.classList.add('wrapper', 'swipe');
  divider.classList.add('divider');
  slider.classList.add('slider');

  // addedEl.setAttribute('id', `${section}`);
  addedEl.setAttribute('categories', (title === 'Categorias' ? '' : title));
  h1.innerHTML = title[0].toUpperCase() + title.substr(1)

  addedEl.appendChild(container);
  container.appendChild(wrapper);
  wrapper.appendChild(h1);
  wrapper.appendChild(divider);
  wrapper.appendChild(slider);
  divider.appendChild(first);
  divider.appendChild(last);
  
  $('body .categories').appendChild(addedEl);
  addCategories(`.${section}`, list);
}

function addCategories(section, list) {
  const attr = (section === '.best-city' || section === '.go-category') ? 'title' : 'event_id',
        slides = [],
        slider = $(`${section} .container .wrapper .slider`),
        limit = parseInt($(`${section} .wrapper`).offsetWidth / (section.includes('go-category')
                                                                  ? 130
                                                                  : section.includes('best-city')
                                                                      ? 230
                                                                      : 280
                                                                ));
  
  list.forEach(item => {
    const addedEl = $_cel('div');

    if (section === '.best-city' || section === '.go-category') {
      const banner = $_cel('div'),
            anchor = $_cel('a'),
            info = $_cel('h5');
            
      addedEl.setAttribute('title', (item?.class || item?.title));
      anchor.setAttribute('title', (item?.class || item?.title));
      banner.style.backgroundImage = `url(${item.url})`;
      info.innerHTML = item?.title || item?.event_name;
      
      banner.classList.add('banner');
      addedEl.classList.add('slide');
  
      anchor.appendChild(info);
  
      addedEl.appendChild(banner);
      addedEl.appendChild(anchor);

    } else {
      const banner = $_cel('div'),
              shop = $_cel('div'),
                cartBTN = $_cel('button'),
                  icon = $_cel('i'),
  
            eInfo = $_cel('div'),
              description = $_cel('div'),
                title = $_cel('div'),
                  h5 = $_cel('h5'),
                  h3= $_cel('h3'),
  
              info = $_cel('div'),
                eDate = $_cel('div'),
                  week = $_cel('p'),
                  day = $_cel('h4'),
                  month = $_cel('p'),
  
                address = $_cel('div'),
                  text = $_cel('p'),
                  sponsored = $_cel('div'),
  
                more = $_cel('div'),
                  iMore = $_cel('i'),
                  moreInfo = $_cel('div');
  
      icon.textContent = 'shopping_cart';
  
      addedEl.classList.add('slide');

      banner.classList.add('banner');
      shop.classList.add('shop-cart');
      cartBTN.classList.add('btn', 'btn-cart');
      icon.classList.add('material-symbols-outlined');
      
      eInfo.classList.add('event-info');
      description.classList.add('description');
      title.classList.add('title');
      info.classList.add('info');
      
      eDate.classList.add('event-date');
      week.classList.add('week');
      day.classList.add('day');
      month.classList.add('month');

      address.classList.add('event-address');
      text.classList.add('text');
      sponsored.classList.add('sponsored');

      more.classList.add('more');
      iMore.classList.add('material-symbols-outlined');
      moreInfo.classList.add('more-info');
      
      addedEl.setAttribute('event_id', `${item.id}`);
      banner.style.backgroundImage = `url(${item.pictures?.detail})`;
      h5.textContent = `${item?.event_address?.city}/${useUf(item.event_address?.state)}`;
      h3.textContent = item?.title || item?.event_name;
      week.textContent = weekDay(item?.event_date[0]?.begin_date?.substr(0, 10)) || '';
      day.textContent = item?.event_date[0]?.begin_date?.substr(0, 2) || 'Em breve';
      month.textContent = getMonth(item.event_date[0]);
      text.textContent = item?.address?.locale || item?.event_address?.complement;
      iMore.textContent = 'add_circle';

      cartBTN.onclick = ctrlShoppingCart;
      iMore.onclick = ctrlInfo;
      
      addedEl.appendChild(banner);
      addedEl.appendChild(shop);
      addedEl.appendChild(eInfo);
  
      shop.appendChild(cartBTN);
  
      cartBTN.appendChild(icon);
  
      eInfo.appendChild(description);
      eInfo.appendChild(info);
  
      description.appendChild(title);
      title.appendChild(h5);
      title.appendChild(h3);
  
      address.appendChild(text);
      address.appendChild(sponsored);
  
      info.appendChild(eDate);
      info.appendChild(address);
      info.appendChild(more);
  
      eDate.appendChild(week);
      eDate.appendChild(day);
      eDate.appendChild(month);
  
      more.appendChild(iMore);
      more.appendChild(moreInfo);
  
      disabledEL(item, cartBTN, sponsored);
      addNetwork(item, address);
    }

    slides.push(addedEl);
  });

  slides.forEach(slide => slider.appendChild(slide));

  if (limit < list.length) {
    for (let i = 0; i < limit; i++) slider.insertBefore(slides[slides.length - (i + 1)].cloneNode(true), slider.children[0]);

    for (let i = 0; i < list.length; i++) {
      if (slides[i].getAttribute(attr) === slider.children[0].getAttribute(attr)) break;
      else slider.appendChild(slides[i].cloneNode(true));
    }
  }

  list.length > 0 && slindingCategories(section);
}

export function addShopActive(event_id) {
  const btns = $_all('.shop-cart .btn-cart');

  cartList?.forEach(item =>
    event_id === item.id &&
      btns.forEach(btn =>
        btn.parentElement.parentElement?.getAttribute('event_id') === event_id &&
          btn.classList.add('active')
      )
  );
}

export function removeShopActive(event_id) {
  const btns = $_all('.shop-cart .btn-cart.active');

  cartList?.forEach(item =>
    event_id === item.id &&
      btns.forEach(btn =>
        btn.parentElement.parentElement.getAttribute('event_id') === event_id &&
          btn.classList.remove('active')
      )
  );
}