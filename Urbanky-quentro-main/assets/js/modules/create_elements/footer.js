import { footerItems } from '../../../__mocks__/footerItems.js';
import { $, $_cel, pathname } from '../../main.js';

function createFooter() {
  footerItems.forEach(item => {
    const addedEl = $_cel('div');

    addedEl.innerHTML = item.element;
    addedEl.classList.add('container', item.name);

    $('footer').appendChild(addedEl)

    if (
      item.name === 'producers' &&
      (
        pathname.includes('compra') ||
        pathname.includes('email') ||
        pathname.includes('pagamento') ||
        pathname.includes('parabens') ||
        pathname.includes('voucher')
      )
    ) addedEl.remove();
  });
}

export { createFooter }