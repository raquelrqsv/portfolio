import { $, $_cel } from '../../main.js';
import { faq } from '../../../__mocks__/faq.js';
import { openAccordion, setHeight } from '../animations.js';

export function faqPage() {
  const contentEl = $('.faq .container .accordion');

  faq.forEach(item => {
    const addedEl = $_cel('li'),
            details = $_cel('div'),
              summary = $_cel('summary'),
                h4 = $_cel('h4'),
                i = $_cel('i'),

              info = $_cel('div');

    h4.innerHTML = item.quest;
    info.innerHTML = item.response;
    summary.onclick = openAccordion;

    details.classList.add('details');
    i.classList.add('fa-regular', 'fa-circle-down', 'icon');
    info.classList.add('info');

    addedEl.appendChild(details);

    details.appendChild(summary);
    details.appendChild(info);

    summary.appendChild(h4);
    summary.appendChild(i);

    contentEl.appendChild(addedEl);
    setHeight(details);
  });
}