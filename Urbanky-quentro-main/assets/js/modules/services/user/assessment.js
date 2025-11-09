import { baseServices } from '../urls.js';

export async function insertAssessment(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "id": "",
      "user_id": "${obj.user_id}",
      "event_id": "${obj.event_id}",
      "assessment": "${obj.assessment}"
    }`
  };

  try {
    return await fetch(baseServices('assessment/createAssessment.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Assessment Updated sucessfuly!') message = 'Houve um erro!!! Tente novamente mais tarde';

                    return { status: validations, message: message };
                  });
  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}

export async function getAssessment(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "event_id": ""
    }`
  };

  try {
    return await fetch(baseServices('assessment/getAssessment.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { data, validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Request completed!') message = 'Houve um erro!!! Tente novamente mais tarde';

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

export async function deleteAssessment(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "event_id": "${obj.event_id}"
    }`
  };

  try {
    return await fetch(baseServices('assessment/deleteAssessment.php', fields))
                  .then(res => res.ok && res.json())
                  .then(res => {
                    let { validations, message } = JSON.parse(res);

                    if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                    else if (message !== 'Assessment Deleted sucessfuly!') message = 'Houve um erro!!! Tente novamente mais tarde';

                    return { status: validations, message: message };
                  });
    } catch {
      return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}