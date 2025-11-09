import { baseServices } from './urls.js';

export async function voucherData(obj) {
  const fields = {
    access_token: obj.access_token,
    user_id: obj.user_id
  }

  try {
    return await fetch(baseServices('vouchers/getVouchers.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { data, datago2, validations, message } = JSON.parse(res);
  
                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'Voucher Encontrado') message = 'Houve um erro, tente novamente mais tarde';
  
                     return { data: data, datago2: (datago2?.items || []), status: validations, message: message };
                   });

  } catch {
    return { data: [], status: false, message: 'Houve um erro, tente novamente mais tarde!' };  }
}

export async function voucherTransferUpdate(obj) {
  const postfields = `{
    "order_token": "${obj.order_token}",
    "status": "${obj.order_token}"
  }`;

  try {
    return await fetch(`assets/php/services/vouchers/voucherTransferUpdate.php?postfields=${postfields}`)
                   .then(res => res.json())
                   .then(res => {
                     let { validations, message } = JSON.parse(res);
  
                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'Voucher Encontrado') message = 'Houve um erro, tente novamente mais tarde';
  
                     return { status: validations, message: message };
                   });

  } catch {
    return { status: false, message: 'Houve um erro, tente novamente mais tarde!' };  }
}