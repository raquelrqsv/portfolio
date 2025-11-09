import { baseUrl } from './urls.js';

export async function getEvents() {
  try {
    return await fetch(`${baseUrl}/services/events/getEvents.php`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     const { data } = JSON.parse(res);
                     return data;
                   });
  } catch {
    return [];
  }
}

export async function getEvent(event_id) {
  try {
    return await fetch(`${baseUrl}/services/events/getEvent.php?event_id=${event_id}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     const { data } = JSON.parse(res);
                     data.category = 'event';
                     return data;
                   });
  } catch {
    return {};
  }
}

export async function getTickets(event_id) {
  try {
    return await fetch(`${baseUrl}/services/events/getTickets.php?event_id=${event_id}`)
                   .then(res => res.ok && res.json())
                   .then(res => JSON.parse(res).data.getTicket);
  } catch {
    return [];
  }
}

export async function getBoarding(obj) {
  const postfields = `{
    "event_date_id":"${obj.date_id}",
    "event_id":"${obj.event_id}"
  }`;

  try {
    return await fetch(`${baseUrl}/services/events/getBoarding.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                    let { data, message, validations } = JSON.parse(res);
                    
                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Boarding Points Found!') message = 'Houve um erro, tente novamente mais tarde';

                    return { data: data.travel, status: validations, message: message }
                   });
  } catch {
    return { data: [], status: false, message: 'Houve um problama, tente novamente mais tarde' };
  }
}