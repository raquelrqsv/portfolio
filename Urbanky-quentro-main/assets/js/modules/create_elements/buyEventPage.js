import { $, $_cel } from '../../main.js';
import { useEvent } from '../utils/hooks/useEventData.js';
import { capitalizeLimit } from '../utils/capitalizeText.js';
import { getDevice } from '../utils/device.js';
import { checkSummary, createOptions } from './shoppPages/createPageElements.js';
import { handleSubmit } from '../controls/controllerBuyEvent.js';
import { handleAmount } from './shoppPages/elements/createSummary.js';
import { handleCartEvent } from '../utils/hooks/user/useShoppingCart.js';

export async function buyEventPage() {
  const params = new URLSearchParams(window.location.search),
        { event } = await useEvent(params.get('event_id')),

        section = $('.shopping-event .container .content'),
        banner = section.children[0],

        name = section.children[1].children[0].children[0],
        opening = section.children[1].children[1].children[0],
        description = section.children[1].children[1].children[1],
        ageRating = section.children[1].children[1].children[2],
        production = section.children[1].children[1].children[3];

  section.setAttribute('event_id', event.id);
  banner.style.backgroundImage = `url(${event.pictures.banner})`;
  name.textContent = event.event_name;
  // opening.innerHTML = `<span>Abertura dos portões: </span>${event?.event_date[0]?.begin_date?.substr(11, 5)}h.`;
  opening.style.display = 'none';
  description.innerHTML = capitalizeLimit(event.event_description);
  ageRating.innerHTML = `<span>Classificação: </span>${event.indicative_age < 1 ? 'Livre' : event.indicative_age + ' anos'}.`;

  if (event?.tickets?.filter(ticket => ticket.type === 'TRANSPORTE').length > 0) {
    const more = $_cel('p');

    production.innerHTML = `<span>Produção: </span>${event?.tickets?.filter(ticket => ticket.type === 'TRANSPORTE').length > 0 ? 'GO2' : 'Urbanky'}.`;
    more.innerHTML = `<span><a href ="${event?.know_more?.link}" target="_blank">Fale com o Produtor.</a></span>`;

    section.children[1].children[1].appendChild(more);
  }

  section.nextElementSibling.children[0].lastElementChild.onclick = handleSubmit;
  
  await createOptions(event.id, section);
  handleAmount(handleCartEvent(event.id)?.tickets?.reduce((sum, ticket) => sum += ticket.price * ticket.qnt, 0));
  checkSummary(event.id);

  if (window.pageYOffset > 400) window.scrollTo(0, 0);
  if (getDevice()) {
    $('.wrapper .prev').classList.add('device');
    $('.wrapper .next').classList.add('device');
  }
}