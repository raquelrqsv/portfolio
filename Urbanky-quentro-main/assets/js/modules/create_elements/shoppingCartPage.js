import { $, $_cel } from '../../main.js';
import { handleSubmit, removeEvent } from '../controls/controllerShoppingCart.js';
import { useEventsData } from '../utils/hooks/useEventData.js';
import { useCartListData } from '../utils/hooks/user/useShoppingCart.js';
import { checkSummary, createOptions } from './shoppPages/createPageElements.js';
import { handleAmount } from './shoppPages/elements/createSummary.js';

const cartList = window.history.state?.cartList ? useCartListData().cartList.filter(({ id }) => id === window.history.state.cartList[0].id) : useCartListData().cartList,
      content = _ => $('.container .content'),
      summary = _ => $('.container .summary');

function shoppingCartPage() {
  loadPage();
  window.addEventListener('resize', settingHeight);
}

async function loadPage() {
  const contentEl = $('.shopping-cart .events'),
        submit = $('.description .submit');

  submit.onclick = handleSubmit;

  cartList?.forEach(async (item, i) => {
    const event = useEventsData().events.filter(element => item.id === element.id)[0],
          addedEl = $_cel('div'),
            input = $_cel('input'),
            image = $_cel('div'),

            info = $_cel('div'),
              event_name = $_cel('h3'),

            clear = $_cel('div');

    addedEl.setAttribute('event_id', event.id);
    addedEl.classList.add('event');

    input.id = 'index';
    input.type = 'checkbox';

    image.style.backgroundImage = `url(${event?.pictures?.site_slide_responsive || event?.pictures?.banner})`;
    image.classList.add('image');

    event_name.textContent = event.event_name;
    event_name.classList.add('event-name');

    info.classList.add('info');
    info.appendChild(event_name);

    if (event.event_date.length > 1) {
      const date = $_cel('p');

      date.textContent = `${event?.event_date[0]?.begin_date?.substr(0, 10)} > ${event?.event_date[event.event_date.length - 1]?.begin_date?.substr(0, 10)}`

      date.classList.add('full-date');
      info.appendChild(date);
    }

    clear.classList.add('material-symbols-outlined', 'btn', 'clear');
    clear.onclick = removeEvent;
    clear.textContent = 'delete';

    addedEl.appendChild(input);
    addedEl.appendChild(image);
    addedEl.appendChild(info);
    addedEl.appendChild(clear);

    contentEl.appendChild(addedEl);

    if (item?.tickets?.filter(ticket => ticket.type === 'TRANSPORTE').length > 0) {
      const more = $_cel('p');
      more.innerHTML = `<span><a href ="${event?.know_more?.link}" target="_blank">Fale com o Produtor.</a></span>`;
      info.appendChild(more);
    }
    
    await createOptions(event.id, addedEl);
    
    if (i < cartList.length - 1) addedEl.classList.add('hr');
    checkSummary(item.id);
  });

  handleAmount(cartList.reduce((sum, item) => {
    if (item.tickets.length > 0) item.tickets.forEach(({ price, qnt }) => qnt > 0 && (sum += price * qnt));
    return sum;
  }, 0));
}

function settingHeight() {
  if (window.innerWidth > 783) {
    if (content().offsetHeight < summary().offsetHeight) content().style.minHeight = summary().offsetHeight + 'px';
    else summary().style.minHeight = content().offsetHeight + 'px';

  } else if (summary().style.minHeight) summary().removeAttribute('style');
}

export { shoppingCartPage }