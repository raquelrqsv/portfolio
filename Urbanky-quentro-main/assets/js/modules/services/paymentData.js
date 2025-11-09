import { baseServices, baseUrl } from './urls.js';

export async function getCouponEvent(event_id) {
  try {
    return await fetch(`${baseUrl}/services/payments/getCoupon.php?event_id=${event_id}`)
                   .then(res => res.json())
                   .then(res => {
                     const { data } = JSON.parse(res);
                     return { data: data };
                   });

  } catch {
    return { data: [] }
  }
}

export async function generatePix(data) {
  try {
    return await fetch(`${baseUrl}/services/payments/generatePix.php?postfields=${data}`)
                   .then(res => res.json())
                   .then(res => {
                     let { data, message } = JSON.parse(res);

                     if (message !== 'Transaction successfully completed!') 'Não foi possivel gerar o pix';
                     
                     return {
                       data: data[0][0],
                       message: message,
                       status: data[0].length < 1 ? false : true
                     } 
                   });

  } catch {
    return { data: [], status: false, message: 'Houve um erro, tente novamente mais tarde!' };
  }
}

export async function payment(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: obj.data
  };

  try {
    return await fetch(baseServices('payments/payment.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { message, validations } = JSON.parse(res);

                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message === 'Not all responses are ok') message = 'Volte a compra e verifique se os campos foram preenchidos corretamente ou esse usuário já ultrapassou o limite por dia';
                     else if (message !== 'Vouchers created successfully' || message !== 'Vouchers Criados com Sucesso') message = 'Não foi possível gerar o voucher!!!';
                     
                     return { status: (message.includes('Volte') ? false : validations), message: message };
                   });
    
  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}