import { $, $_cel } from '../../../../../main.js';
import { currentTicket, openOptions, removePassenger } from '../../../../controls/shopping-cart/ctrlShop.js';
import { getMonth, getMonthExtensive, weekDay } from '../../../../utils/getDate.js';
import { useBoardingData, useGetBoarding, useShoppData } from '../../../../utils/hooks/useEventData.js';
import { handleCartEvent } from '../../../../utils/hooks/user/useShoppingCart.js';
import { useUf } from '../../../../utils/hooks/user/useUfState.js';

async function createExtra(dataUser, index) {
  const summary = $(`.summary-boardings[event_id="${currentTicket.event_id}"] .summary-extra`),
        event = useShoppData(currentTicket.event_id),
        date = event.event_date.filter(({ id }) => id === currentTicket.event_date_id)[0],
        { city, complement, neighborhood, street, street_number, state, zip_code } = event.event_address,
        point = (useBoardingData(currentTicket.event_id) || await useGetBoarding(currentTicket.event_id)).filter(point => point.travel_id === currentTicket.boarding_point_id)[0],
        addressBoarding = point?.address,
        userID = dataUser.split(' - '),
        extraSummary = $_cel('div'),
          title = $_cel('h4'),

          dateEl = $_cel('div'),
            week = $_cel('p'),
            day = $_cel('p'),
            month = $_cel('p'),

          info = $_cel('div'),
            btns = $_cel('div'),
              edit = $_cel('button'),
                text = $_cel('span'),
                ico = $_cel('span'),

              del = $_cel('button'),
                delIco = $_cel('span'),

            eventInfo = $_cel('div'),
              event_name = $_cel('h3'),
              address = $_cel('p'),

            passenger = $_cel('div'),
              labelPassenger = $_cel('h4'),
              user = $_cel('p'),

            boarding = $_cel('div'),
              labelBoarding = $_cel('h4'),
              pointBoarding = $_cel('p'),
              infoBoarding = $_cel('p');
  
  extraSummary.id = currentTicket.id;
  extraSummary.setAttribute('event_id', currentTicket.event_id);
  extraSummary.setAttribute('date_id', date.id);
  extraSummary.setAttribute('passenger', userID[1]?.replace(/\D/g, ''));
  extraSummary.classList.add('extra');

  extraSummary.appendChild(title);
  extraSummary.appendChild(dateEl);
  extraSummary.appendChild(info);

  title.classList.add('summary-title');
  title.textContent = `Transporte ${currentTicket.title}`;

  dateEl.classList.add('date');

  dateEl.appendChild(week);
  dateEl.appendChild(day);
  dateEl.appendChild(month);

  week.classList.add('week');
  week.textContent = date.begin_date.toLowerCase().includes('data') ? '' : weekDay(date.begin_date.substr(0, 10), pathname.includes('carrinho'));

  day.classList.add('day');
  day.textContent = date.begin_date.toLowerCase().includes('data') ? `${date.begin_date}` : date.begin_date.substr(0, 2);

  month.classList.add('month');
  month.textContent = date.begin_date.toLowerCase().includes('data') ? '' : getMonthExtensive(getMonth(date));

  info.classList.add('extra-info');
  
  info.appendChild(btns);
  info.appendChild(eventInfo);
  info.appendChild(passenger);
  info.appendChild(boarding);

  btns.classList.add('buttons');
  btns.appendChild(edit);
  btns.appendChild(del);

  edit.classList.add('btn', 'edit');
  edit.setAttribute('date_id', currentTicket.event_date_id);
  edit.setAttribute('edit', true);
  edit.setAttribute('key', index);
  edit.onclick = openOptions;

  edit.appendChild(text);
  edit.appendChild(ico);

  text.textContent = 'Editar';

  ico.classList.add('material-symbols-outlined');
  ico.textContent = 'edit';

  del.classList.add('btn', 'remove');
  del.setAttribute('key', index);
  del.onclick = removePassenger;

  del.appendChild(delIco);

  delIco.classList.add('material-symbols-outlined');
  delIco.textContent = 'delete';

  eventInfo.classList.add('info-event');
  eventInfo.appendChild(event_name);
  eventInfo.appendChild(address);

  event_name.classList.add('event-name');
  event_name.textContent = event.event_name;

  address.classList.add('address');
  address.textContent = `${(complement + ' - ' || '')}${street}, ${street_number} - ${neighborhood}, ${city} - ${useUf(state)}, ${zip_code}`;

  passenger.classList.add('extra-passenger');

  passenger.appendChild(labelPassenger);
  passenger.appendChild(user);

  labelPassenger.textContent = 'Passageiro';
  user.textContent = dataUser;

  boarding.classList.add('extra-boarding');

  boarding.appendChild(labelBoarding);
  boarding.appendChild(pointBoarding);
  boarding.appendChild(infoBoarding);
  
  labelBoarding.textContent = 'Embarque';

  // pointBoarding.textContent = `${point.line} - ${point?.times?.filter(trip => trip.departure_time_id === currentTicket.trip_id)[0]?.exit_time || ''}h`;
  pointBoarding.textContent = `${point.line} - ${point?.times?.reduce((text, time) => {
    if (time.departure_time_id === currentTicket.trip_id)
      return text = time.exit_time.toLowerCase().includes('horário') ? '' : time.exit_time + 'h';
  }, '')}`

  infoBoarding.textContent = `${addressBoarding}`;

  summary.appendChild(extraSummary);
  
  if(summary.previousSibling.classList.contains('disabled')) {
    summary.style.animation = 'display-enable .75s ease-in forwards';
    summary.nextSibling.style.animation = 'display-enable .75s ease-in forwards';
    
    summary.classList.remove('disabled');
    summary.nextSibling.classList.remove('disabled');
  
    setTimeout(_ => {
      summary.removeAttribute('style');
      summary.nextSibling.removeAttribute('style');
    }, 740);
  }
}


async function editExtra(element) {
  const summary = $(`.summary-boardings[event_id="${currentTicket.event_id}"] .summary-extra .extra[id="${currentTicket.id}"]`),
  event = useShoppData(currentTicket.event_id),
  date = event.event_date.filter(({ id }) => id === currentTicket.event_date_id)[0],
  point = useBoardingData(currentTicket.event_id).filter(point => point.travel_id === currentTicket.boarding_point_id)[0];

  summary.children[0].textContent = `Transporte ${currentTicket.title}`;

  summary.children[1].children[0].textContent = date.begin_date.toLowerCase().includes('data') ? '' : weekDay(date.begin_date.substr(0, 10), true);
  summary.children[1].children[1].textContent = date.begin_date.toLowerCase().includes('data') ? `${date.begin_date}` : date.begin_date.substr(0, 2);
  summary.children[1].children[2].textContent = date.begin_date.toLowerCase().includes('data') ? '' : getMonthExtensive(getMonth(date));

  summary.children[2].children[0].children[0].setAttribute('date_id', currentTicket.event_date_id);

  summary.children[2].children[2].children[1].textContent = `${currentTicket.passengers[element.getAttribute('key')].fullName} - ${currentTicket.passengers[element.getAttribute('key')].cpf}`;

  summary.children[2].children[3].children[1].textContent = `${point.line} - ${point?.times?.filter(trip => trip.departure_time_id === currentTicket.trip_id)[0]?.exit_time || ''}h`;
}


function clearElement(element) {
  [...element.children].forEach((child, i) => {
    if (i > 0) {
      if (child.classList.contains('seat')) child.children[0].children[0].children[0].children[0].checked = false;
      else  if (child.classList.contains('point')) {
        child.removeAttribute('id');
        child.setAttribute('disabled', '');

        if ([...child.children[0].children[0].children].filter(input => input.checked)[0]) {
          [...child.children[0].children[0].children].filter(input => input.checked)[0].checked = false;
          [...child.children[0].children[1].children].filter(li => li?.classList?.contains('active'))[0]?.classList?.remove('active');

          child.children[1].classList.remove('active');
        }

      } else if (child.classList.contains('trips-content')) {
        const tripInfo = [...child.children].filter(trip => trip.classList.contains('active'))[0];
        tripInfo.setAttribute('disabled', '');

        if ([...tripInfo.children[0].children[0].children[0].children].filter(input => input.checked)[0]) {
          [...tripInfo.children[0].children[0].children[0].children].filter(input => input.checked)[0].checked = false;
          [...tripInfo.children[0].children[0].children[1].children].filter(li => li.classList.contains('active'))[0].classList.remove('active');

          tripInfo.children[0].children[1].classList.remove('active');
        }

      } else if (child.classList.contains('passenger')) {
        child.removeAttribute('id');
        
        [...child.children].forEach(field => {
          if (field.classList.contains('pcd')) field.children[0].children[0].checked = false;
          else if (field.className.includes('field')) field.children[1].value = '';
          else if (field.classList.contains('submit')) field.setAttribute('disabled', '');
        });
      }
    }
  });
}


function populateElement(element, index) {
  handleCartEvent(element.getAttribute('event_id'))?.tickets
    ?.filter(({ type, qnt }) => (type.toLowerCase() === 'transporte' && qnt > 0))
    ?.forEach(ticket => {
      const trip_id = ticket.trip_id;

      $(`.seat[event_id="${element.getAttribute('event_id')}"] input[id="${ticket.id}"]`).click();
      $(`.point[id="${ticket.id}"] details ul li label[for="${ticket.boarding_point_id}"]`)?.click();
      $(`.trips[id="${ticket.id}"] details ul li label[for="${trip_id}"]`)?.click();

      const form = $(`.passenger[id="${ticket.id}"]`);

      for (let i = 0; i < form.children.length; i++)
        if (form.children[i].className.includes('field'))
          form.children[i].children[1].value = ticket.passengers[index][form.children[i].children[1].name];

      form.lastElementChild.setAttribute('edit', true);
      form.lastElementChild.setAttribute('key', index);
    });
}


export { createExtra, editExtra, clearElement, populateElement }