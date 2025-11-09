import { voucherData, voucherTransferUpdate } from '../../../services/voucherData.js';
import { useUserData } from './useUserData.js';

async function useVoucherData() {
  const { data, datago2, status, message } = await voucherData(useUserData()),
        arr = datago2.reduce((arr, go2) => {
          Object.keys(go2)?.forEach(item => {
            go2[item]?.forEach(el => {
              el.voucher_type = 'TRANSPORTE';
              arr.push(el);
            });
          });

          return arr;
        }, []);

  data?.forEach(item => arr.push(item));

  return { vouchers: arr, status: status, message: message }
}

async function useTransfer(type, obj) {
  let status, message, aux = obj.status;

  if (type === 'transfer') {
    obj.status = 'MIGRACAO'
    const transfer = await voucherTransferUpdate(obj);
    status = transfer.status;
    message = transfer.message;
  }

  if (!status) obj.status = aux;

  return { status: status, message: message };
}

export {
  useVoucherData,
  useTransfer
}