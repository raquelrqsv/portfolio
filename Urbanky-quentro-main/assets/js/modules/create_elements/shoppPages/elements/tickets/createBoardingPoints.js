import { $_cel, localeString } from '../../../../../main.js';
// import { boarding_points } from '../../../../../../__mocks__/boardingPoints.js';
import { handleTicket } from '../../../../controls/shopping-cart/ctrl_shop/ctrlPoints.js';
import { capitalizeFirst } from '../../../../utils/capitalizeText.js';
import { changeCurrentTicket, currentTicket, handlePoints } from '../../../../controls/shopping-cart/ctrlShop.js';
import { createPassenger } from './formBoarding.js';
import { createExtra } from '../summary/createExtra.js';
import { useGetBoarding } from '../../../../utils/hooks/useEventData.js';

// Create the boarding points
async function createBoardingPoints(event, element, ticket) {
  const seat = $_cel('fieldset'),

      boardingPoint = $_cel('div'),
        details = $_cel('details'),
          summary = $_cel('summary'),
            listPoint = $_cel('ul'),

        labelPoint = $_cel('label'),
        
        tripsContent = $_cel('div');

  seat.classList.add('seat');
  seat.setAttribute('event_id', ticket.event_id);

  boardingPoint.classList.add('point');
  boardingPoint.setAttribute('disabled', '');
  boardingPoint.appendChild(details);
  boardingPoint.appendChild(labelPoint);

  labelPoint.classList.add('boarding-label');
  labelPoint.textContent = 'Ponto de embarque';
  labelPoint.onclick = _ => details.setAttribute('open', '');

  details.appendChild(summary);
  details.appendChild(listPoint);

  tripsContent.classList.add('trips-content');

  element.appendChild(seat);
  element.appendChild(boardingPoint);
  element.appendChild(tripsContent);

  await generateBoardingPoint(
    { event_id: ticket.event_id, date_id: ticket.event_date_id },
    boardingPoint,
    tripsContent
  );

  await ticket.ticketsInfo.forEach(async item => {
    createSeatFields(event, seat, item);
    changeCurrentTicket(event.id, item.id);

    if (ticket?.event_date_id === currentTicket?.event_date_id)
      await currentTicket?.passengers?.forEach(async ({ fullName, cpf }, i) => await createExtra(`${fullName} - ${cpf}`, i));
  });

  createPassenger(element);
}


// Creates the seat options
function createSeatFields(event, element, ticket) {
  const installments = (event?.installments || 1),
        field = $_cel('div'),
          checkbox = $_cel('div'),
            radio = $_cel('div'),
              input = $_cel('input'),
              span = $_cel('span'),

            label = $_cel('label'),

          values = $_cel('div'),
            price = $_cel('h4'),
            plots = $_cel('span');
  
  field.classList.add('field');
  field.appendChild(checkbox);
  field.appendChild(values);

  checkbox.classList.add('check');
  checkbox.appendChild(radio);
  checkbox.appendChild(label);

  radio.classList.add('radio');
  radio.appendChild(input);
  radio.appendChild(span);

  input.id = ticket.id;
  input.name = 'armchair';
  input.type = 'radio';
  input.onclick = handleTicket;
  
  label.textContent = capitalizeFirst(ticket?.title);

  values.classList.add('values');
  values.appendChild(price);
  values.appendChild(plots);

  price.textContent = parseInt(ticket.price).toLocaleString('pt-BR', localeString);
  price.classList.add('price');

  plots.textContent = `${installments}x ${(ticket.price / installments).toLocaleString('pt-BR', localeString)}`;
  plots.classList.add('installments');

  element.appendChild(field);
}


// Generate boarding points options
async function generateBoardingPoint(obj, pointEl, content) {
  const { boarding_points } =  await useGetBoarding(obj);

  boarding_points?.filter(point => point.date_id === obj.date_id)?.forEach((item, i) => {
    const input = $_cel('input'),
          li = $_cel('li'),
          label = $_cel('label'),

          tripsInfo = $_cel('div'),
            trips = $_cel('div'),
              details = $_cel('details'),
                summary = $_cel('summary'),
                listTrip = $_cel('ul'),

          labelTrip = $_cel('label');

    input.id = item.travel_id;
    input.name = `boarding_point_id`;
    input.title = item.line;
    input.type = 'radio';

    pointEl.children[0].children[0].appendChild(input);
    pointEl.children[0].children[1].appendChild(li);
    li.appendChild(label);

    li.setAttribute('point', '');

    label.setAttribute('for', item.travel_id);
    label.textContent = item.line;
    label.onclick = e => handlePoints(e, pointEl);

    content.appendChild(tripsInfo);

    tripsInfo.classList.add('trips-info');
    
    if (i < 1) tripsInfo.classList.add('active');

    tripsInfo.setAttribute('boarding_id', item.travel_id);
    tripsInfo.setAttribute('disabled', '');
    tripsInfo.appendChild(trips);
    
    trips.classList.add('trips');
    trips.appendChild(details);
    trips.appendChild(labelTrip);
    
    details.appendChild(summary);
    details.appendChild(listTrip);

    labelTrip.classList.add('boarding-label');
    labelTrip.textContent = 'Horário de embarque';
    labelTrip.onclick = _ => details.setAttribute('open', '');

    generateTrip(item, trips);
  });
}


// Creates the pick-up time options
function generateTrip(point, tripsEl) {
  point?.times.forEach(trip => {
    const input = $_cel('input'),
          li = $_cel('li'),
            label = $_cel('label');

    input.id = trip.departure_time_id;
    input.name = `trip_${trip.departure_time_id}`;
    input.title = trip.exit_time.toLowerCase().includes('horário') ? trip.exit_time : trip.exit_time + 'h';
    input.type = 'radio';

    tripsEl.children[0].children[0].appendChild(input);
    tripsEl.children[0].children[1].appendChild(li);
    
    li.appendChild(label);

    label.setAttribute('for', trip.departure_time_id);
    label.textContent = trip.exit_time.toLowerCase().includes('horário') ? trip.exit_time : trip.exit_time + 'h';
    label.onclick = e => handlePoints(e, tripsEl);
  });
}

export { createBoardingPoints }