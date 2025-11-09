import { showAlert } from '../utils/hooks/useError.js';
import { useTransfer } from '../utils/hooks/user/useVoucher.js';

async function transferVoucher(voucher) {
  const transfer = {
    id: (voucher?.id || voucher._id),
    go2_id: (voucher?._id || ''),
    event_id: (voucher?.event_id || voucher.event.id),
    event_date_id: (voucher?.event_date_id || voucher.date.id),
    order_token: (voucher?.order_token || voucher.code),
    ticket_id: (voucher?.ticket_id || voucher.ticket.id),

    user_data: {
      user_id: voucher.user_data.user_id,
      user_name: voucher.user_data.user_name
    }
  }
  
  const { status, message } = await useTransfer('transfer', voucher);
  
  if (status)
    navigator.clipboard.writeText(`${window.origin}/transferir-voucher.html?voucher=${JSON.stringify(transfer)}`)
      .then(_ => showAlert({ alert: '', text: 'Link enviado para área de transferência!' }));

  else {
    const msn = message.split(', ');
    showAlert({ alert: msn[0], text: (msn[1] || '') });
  }
}

function copyOrderToken(order) {
  navigator.clipboard.writeText(order)
    .then(_ => showAlert({ alert: '', text: 'QR Code copiado com sucesso' }));
}

function confirm() {
  console.log('confirmar tranferência de voucher');
}

function cancel() {
  console.log('cancelar tranferência de voucher');
}


export {
  cancel,
  confirm,
  copyOrderToken,
  transferVoucher
};