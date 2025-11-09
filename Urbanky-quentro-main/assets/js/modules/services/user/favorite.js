import { baseServices } from '../urls.js';

export async function createFavorite(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "id": "",
      "user_id": "${obj.user_id}",
      "event_id": "${obj.event_id}"
    }`
  };

  try {
    return await fetch(baseServices('favorite/createFavorite.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Event Favorited!') message = 'Houve um erro, tente novamente mais tarde';

                    return { status: validations, message: message };
                  });
  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}

export async function getFavorite(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "event_id": ""
    }`
  };

  try {
    return await fetch(baseServices('favorite/getFavorite.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { data, validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Request completed!') message = 'Houve um erro, tente novamente mais tarde';

                    return {
                      data: data?.data || data,
                      status: validations,
                      message: message
                    };
                  });
  } catch {
    return { data: [], status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}

export async function deleteFavorite(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "event_id": "${obj.event_id}"
    }`
  };

  try {
    return await fetch(baseServices('favorite/deleteFavorite.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Favorite Deleted successfully!') message = 'Houve um erro!!! Tente novamente mais tarde';

                    return { status: validations, message: message };
                  });
    } catch {
      return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}