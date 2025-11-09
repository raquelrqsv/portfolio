import { $, $_cel, pathname } from '../../main.js';
import { useEvent } from '../utils/hooks/useEventData.js';
import { useVoucherData } from '../utils/hooks/user/useVoucher.js';
import { showAlert } from '../utils/hooks/useError.js';
import { cancel, confirm, copyOrderToken, transferVoucher } from '../controls/controllerVouhcers.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';

const typeStatus = {
  active: 'Ativo',
  pending: 'Pendente',
  expired: 'Expirado'
}

export function vouchersPage() {
  if (!pathname.includes('transferir')) addVoucher();
  else voucherTransfer();
}

async function addVoucher() {
  const informative = $('.vouchers .slider .informative'),
        { vouchers, status, message } = await useVoucherData();

  if (vouchers.length < 1) {
    informative.children[0].textContent = 'Você ainda não possui vouchers';
    !status && showAlert({ alert: message.split(', ')[0], text: message.split(', ')[1] || '' });
    
  } else {
    informative.classList.add('disabled');
    
    vouchers?.forEach(async (voucher, i) => {
      i < 1 && $('.preloader').classList.add('load');

      if (!voucher.status.toLowerCase().includes('expir') || !voucher.status.toLowerCase().includes('cancel')) {
        const { event } = await useEvent((voucher?.event_id || voucher.event.id)),
              contentEl = $('.vouchers .wrapper .slider'),
              addedEl = $_cel('div'),
                extra = $_cel('div'),
                  image = $_cel('div'),
                  transfer = $_cel('button'),
  
                info = $_cel('div'),
                  title = $_cel('div'),
                  eventName = $_cel('h3'),
                  date = $_cel('p'),
    
                status = $_cel('div'),
                  condition = $_cel('p'),
                  type = $_cel('p'),
                  stage = $_cel('p'),
    
                order = $_cel('div'),
                  code = $_cel('p'),
                  copy = $_cel('button'),
    
                qrcode = $_cel('div');
                  
        qrcode.id = i;
    
        image.style.backgroundImage = `url(${event?.pictures?.slide_site || event?.banner})`;
  
        transfer.textContent = 'Transferir';
        transfer.onclick = _ => transferVoucher(voucher);
    
        eventName.textContent = event.event_name;
        date.textContent = (event?.event_date?.filter(date => date.id === voucher.event_date_id)[0]?.begin_date.substr(0, 10) || '');
        
        condition.textContent = (typeStatus[voucher.status.toLowerCase()] || voucher.status).toUpperCase();
        stage.textContent = event.tickets.filter(ticket => ticket.id === (voucher?.ticket_id || voucher.ticket.id))[0]?.stage;
        type.textContent = event.tickets.filter(ticket => ticket.id === (voucher?.ticket_id || voucher.ticket.id))[0]?.type;
        
        code.textContent = (voucher?.order_token || voucher.token);
        copy.textContent = 'content_copy';
    
        addedEl.classList.add('voucher');
        extra.classList.add('extra');
        info.classList.add('info');
        
        image.classList.add('image');
        transfer.classList.add('btn', 'transfer', 'disabled');
  
        //voucher.status !== 'ACTIVE' && transfer.classList.add('disabled');
    
        title.classList.add('title');
        eventName.classList.add('event-name');
        date.classList.add('date');
    
        status.classList.add('status');
        condition.classList.add('condition');
        type.classList.add('type');
        stage.classList.add('stage');
    
        order.classList.add('order-token');
        code.classList.add('code');
        copy.classList.add('material-symbols-outlined', 'btn', 'copy');
    
        qrcode.classList.add(`qrcode`);
    
        contentEl.appendChild(addedEl);
    
        addedEl.appendChild(extra);
        addedEl.appendChild(info);
        addedEl.appendChild(qrcode);
    
        extra.appendChild(image);
        extra.appendChild(transfer);
    
        info.appendChild(title);
        info.appendChild(status);
        info.appendChild(order);
    
        title.appendChild(eventName);
        title.appendChild(date);
    
        status.appendChild(condition);
        status.appendChild(type);
        status.appendChild(stage);
    
        order.appendChild(code);
        order.appendChild(copy);
    
        new QRCode($(`.qrcode[id="${i}"]`), {
          text: `${(voucher?.order_token || voucher.token)}`,
          width: 100,
          height: 100,
          colorLight : "#F5F5F5",
          colorDark : "#030303",
          correctLevel : QRCode.CorrectLevel.H
        });
    
        condition.textContent.toLowerCase() === 'ativo' && condition.classList.add('active');
        if (i > 2 && i === vouchers.length - 1) $('.vouchers .wrapper').classList?.add('pad');
    
        copy.onclick = _ => copyOrderToken(voucher.order_token);
  
        if (i === vouchers.length - 1) $('.preloader').classList.remove('load');
  
        if (voucher.voucher_type === 'TRANSPORTE') {
          const boarding = $_cel('div'),
                titleBoarding = $_cel('h4'),
                locale = $_cel('p'),
                dateBoarding = $_cel('p');
  
          boarding.classList.add('boarding');
  
          boarding.appendChild(titleBoarding);
          boarding.appendChild(locale);
          boarding.appendChild(dateBoarding);
  
          titleBoarding.textContent = 'Embarque';
          
          locale.classList.add('locale');
          locale.textContent = voucher.boarding.itineraryIn;
  
          dateBoarding.classList.add('date');
          dateBoarding.textContent = `${voucher.date.date} ${voucher.grade.time}h`;
  
          info.insertBefore(boarding, info.children[1]);
        }
      }
    });
  }
}

async function voucherTransfer() {
  const voucher = JSON.parse(new URLSearchParams(window.location.search).get('voucher')),
        { event } = await useEvent(voucher.event_id),
        informative = $('.vouchers .slider .informative');

  if (!voucher) window.location.back();
  else {
    if (!useLogged()) $('nav .btn.account').click();
    else {
      informative.classList.add('disabled');
      
      const contentEl = $('.vouchers .wrapper .slider'),
            addedEl = $_cel('div'),
              extra = $_cel('div'),
                image = $_cel('div'),
  
              info = $_cel('div'),
                title = $_cel('div'),
                  eventName = $_cel('h3'),
                  date = $_cel('p'),
  
                sender = $_cel('div'),
                  user = $_cel('h3'),
                  text = $_cel('p'),
  
                buttons = $_cel('div'),
                  no = $_cel('button'),
                  yes = $_cel('button');
  
      image.style.backgroundImage = `url(${event?.pictures?.slide_site || event?.banner})`;
    
      eventName.textContent = event.event_name;
      date.textContent = event?.event_date?.filter(date => date.id === voucher.event_date_id)[0]?.begin_date.substr(0, 10);
  
      user.textContent = voucher.user_data.user_name;
      text.textContent = 'quer te presentiar com este voucher, deseja aceitar?';
  
      no.textContent = 'Não';
      no.onclick = _ => cancel();
      yes.textContent = 'Sim';
      yes.onclick = _ => confirm();
    
      addedEl.classList.add('voucher');
      extra.classList.add('extra');
      info.classList.add('info');
      buttons.classList.add('buttons');
      
      image.classList.add('image');
    
      title.classList.add('title');
      eventName.classList.add('event-name');
      date.classList.add('date');
  
      sender.classList.add('sender');
      user.classList.add('user');
      text.classList.add('text');
  
      no.classList.add('btn', 'cancel');
      yes.classList.add('btn', 'confirm');
    
      contentEl.appendChild(addedEl);
    
      addedEl.appendChild(extra);
      addedEl.appendChild(info);
    
      extra.appendChild(image);
    
      info.appendChild(title);
      info.appendChild(sender);
      info.appendChild(buttons);
    
      title.appendChild(eventName);
      title.appendChild(date);
  
      sender.appendChild(user);
      sender.appendChild(text);
  
      buttons.appendChild(no);
      buttons.appendChild(yes);
    }
  }
}