import { useEventsData } from './hooks/useEventData.js';

function falseIDS(data) {
  const ids = data.reduce((arr, item) => {
    const test = useEventsData().events.map(event => event.id);
    if (test.indexOf(item.event_id) < 0) arr.push(item.id);
    return arr;
  }, []);
}

function validID(event_id) {
  if (useEventsData().events.map(({ id }) => id).indexOf(event_id) < 0) return false;
  else return true;
}

function validTicket(event_id, ticket_id) {
  if (!useEventsData().events.filter(({ id }) => id === event_id)[0]?.tickets?.filter(({ id }) => id === ticket_id)) return false;
  else return true;
}

export { falseIDS, validID, validTicket }