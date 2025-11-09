import { getBoarding, getEvent, getEvents, getTickets } from '../../services/eventsData.js';

const events = [],
      event = {},
      shoppEvents = [],
      datesList = [],
      ticketsList = [],
      boardings = [],
      boardingsShop = [],
      
      setEvents = currentEvents => currentEvents?.forEach(event => events.push(event)),
      setDatesList = currentDates => currentDates?.forEach(date => datesList.push(date)),
      setTicketsList = currentTickets => currentTickets?.forEach(ticket => ticketsList.push(ticket)),

      setEvent = currentEvent => {
        for (const field in currentEvent)
          event[field] = currentEvent[field];
      },

      setShopp = (currentEvent, currentTickets) => {
        let add = true;
        const newEvent = currentEvent;
        newEvent.tickets = currentTickets;
        
        for (let i = 0; i < shoppEvents.length; i++) 
          if (shoppEvents[i].id === currentEvent.id) {
            add = false;
            break;
          }

        if (add) shoppEvents.push(newEvent);
      },
      
      setBoarings = (event_id, data) => {
        let add = true;
        if (boardings?.map(({ travel_id }) => travel_id).indexOf(data.travel_id) > -1) add = false;

        if (add) {
          boardings.push(data);
          boardingsShop.push({ event_id: event_id, boardings: boardings });
        }
      };

export const useEventsData = () => ({ events: events }),
             useEventData = () => ({ event: event, ticketsList: ticketsList }),
             useShoppData = event_id => shoppEvents?.filter(item => item.id === event_id)[0],
             useBoardingData = event_id => boardingsShop?.filter(point => point.event_id === event_id)[0]?.boardings;

export async function useEvents() {
  const listEvents = await getEvents();
  setEvents(listEvents);
  events.forEach(event => { if (!event.category) event.category = 'event' });

  return events;
}

export async function useEvent(event_id) {
  const event = await getEvent(event_id),
        tickets = await getTickets(event_id);
        
  setEvent(event);
  setDatesList(event.event_date);
  setTicketsList(tickets);
  setShopp(event, tickets);
  
  return { event: event, tickets: tickets };
}

export async function useGetBoarding(obj) {
  const { data, status } = await getBoarding(obj);
  if (status) data?.forEach(item => setBoarings(obj.event_id, item));
  return { boarding_points: boardings };
}