import { $_cel, pathname } from '../../../../main.js';
import { sliderDate } from '../../../animations.js';
import { handleDate } from '../../../controls/shopping-cart/ctrlShop.js';
import { getDateExtensive, getMonth, getMonthExtensive, weekDay } from '../../../utils/getDate.js';
import { useUf } from '../../../utils/hooks/user/useUfState.js';
import { createSummaryTickets } from './createSummary.js';
import { generateTickets } from './tickets.js';


// Generates swiped purchase date
async function generateDate(event, element) {
  const ticketsData = [
          { type: 'ingresso', dates: [], tickets: [] },
          { type: 'transporte', dates: [], tickets: [] }
        ];

  event?.event_date?.forEach(date => {
    ticketsData.forEach(item => event?.tickets?.filter(({ event_date_id }) => event_date_id === date.id).length > 0 && item.dates.push(date));

    event?.tickets?.forEach(ticket => {
      if (date.id === ticket.event_date_id) {
        const current = ticketsData[ticketsData.findIndex(({ type }) => type === ticket.type.toLowerCase())];

        if (!ticket.type.toLowerCase().includes('transport')) current?.tickets.push(ticket);
        else {
          let add = true;
          
          if (current.tickets.length > 0)
            for (let j = 0; j < current.tickets.length; j++)
              if (current.tickets[j].event_date_id === ticket.event_date_id) {
                add = false;
                break;
              }

          if (add)
            current.tickets.push({
              event_id: ticket.event_id,
              event_date_id: ticket.event_date_id,
              ticketsInfo: []
            });

          current.tickets.filter(el => el.event_date_id === ticket.event_date_id)[0].ticketsInfo.push({ id: ticket.id, position: ticket.position, price: ticket.price, title: ticket.title });
        }
      }
    });
  });

  await createDateElements(event, ticketsData, element);
}

// Create the date elements
async function createDateElements(event, data, element) {
  let beginDate;

  await data.forEach(async item => {
    const ticketsEl = $_cel('div'),

            wrapper = $_cel('div'),
              prev = $_cel('span'),
              next = $_cel('span'),
              datesEl = $_cel('div');

    createSummaryTickets(item, event.id, element);
    
    ticketsEl.appendChild(wrapper);

    prev.textContent = 'chevron_left';
    prev.classList.add('material-symbols-outlined', 'prev');

    next.textContent = 'chevron_right';
    next.classList.add('material-symbols-outlined', 'next');

    item.dates.forEach((date, i) => {
      const dateEl = $_cel('button'),
              dayWeek = $_cel('p'),
              day = $_cel('p'),
              month = $_cel('p');
  
      dateEl.id = date.id;
      dateEl.onclick = handleDate;
      dateEl.classList.add('btn', 'date');
  
      if (i < 1) {
        beginDate = date.begin_date;
        dateEl.classList.add('active');
      }
  
      dateEl.appendChild(dayWeek);
      dateEl.appendChild(day);
      dateEl.appendChild(month);
  
      dayWeek.textContent = date.begin_date.toLowerCase().includes('data') ? '' : weekDay(date.begin_date.substr(0, 10), pathname.includes('carrinho'));
      dayWeek.classList.add('week');
  
      day.textContent = date.begin_date.toLowerCase().includes('data') ? `${date.begin_date}` : date.begin_date.substr(0, 2);
      day.classList.add('day');
  
      month.textContent = date.begin_date.toLowerCase().includes('data') ? '' : getMonthExtensive(getMonth(date));
      month.classList.add('month');
      
      datesEl.appendChild(dateEl);
    });

    datesEl.setAttribute('event_id', event.id);
    datesEl.classList.add('dates');

    wrapper.classList.add('wrapper');
    wrapper.appendChild(prev);
    wrapper.appendChild(next);
    wrapper.appendChild(datesEl);
    
    // Check the type of voucher
    if (item.type.toLowerCase() !== 'transporte') {
      ticketsEl.classList.add('tickets');
      datesEl.id = 'ticket-type';
  
    } else {
      const address = event.event_address,
            fullDate = $_cel('h3'),
            boardingInfo = $_cel('div'),
              title = $_cel('h3'),
              addressEl = $_cel('p');
              
  
      if (beginDate) fullDate.textContent = beginDate.toLowerCase().includes('data') ? `${beginDate}` :  `${weekDay(beginDate?.substr(0, 10), true)}, ${getDateExtensive(beginDate, true)}`;
      fullDate.classList.add('full-date');
  
      boardingInfo.classList.add('boarding-info');
      boardingInfo.appendChild(title);
      boardingInfo.appendChild(addressEl);
  
      title.textContent = event.event_name;
  
      addressEl.classList.add('address');
      addressEl.textContent = `${(address?.complement + ' - ' || '')}${address.street}, ${address.street_number} - ${address.neighborhood}, ${address.city} - ${useUf(address.state)}, ${address.zip_code}`;
  
      ticketsEl.classList.add('boardings');
      datesEl.id = 'boarding-type';
      
      ticketsEl.appendChild(fullDate, ticketsEl.children[2]);
      ticketsEl.appendChild(boardingInfo, ticketsEl.children[2]);
    }

    element.appendChild(ticketsEl);
    
    await generateTickets(item, ticketsEl);
    sliderDate(event.id, (item.type.toLowerCase() !== 'transporte' ? 'ticket-type' : 'boarding-type'));
    
    ticketsEl.classList.add('disabled');
  });
}

export { generateDate }