import { accountMenu, navItems } from '../../../__mocks__/navItems.js';
import { $, $_all, $_cel, pathname } from '../../main.js';
import { setHeight } from '../animations.js';
import { closeForm, sliderForm } from '../controls/ctrlForms.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';
import { createForms } from './forms.js';

async function createNavbar() {
  createLogo();
  createMenu();
  createAccessibility();
  createAccount();
  createIcons();
}

function createLogo() {
  const logo = $_cel('div');

  logo.classList.add('logo');
  logo.innerHTML = `
    <svg version="1.1" id="Camada_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
      x="0px" y="0px" viewBox="0 0 141.7 27" fill="none" xml:space="preserve">
      <g>
        <path d="M23,22.9V0.3h10c2,0,3.5,0.2,4.6,0.6c1.1,0.4,1.9,1.2,2.5,2.1c0.6,1,1,2.2,0.9,3.4c0,0.7-0.1,1.5-0.4,2.2
          c-0.3,0.7-0.7,1.3-1.2,1.9c-1,1.1-2.6,1.8-4.8,2.1c0.7,0.3,1.3,0.7,1.8,1.1c0.9,0.9,1.8,1.9,2.5,3l3.9,6.1h-3.7l-3-4.7
          c-0.9-1.3-1.6-2.4-2.2-3.1c-0.4-0.6-0.9-1.1-1.5-1.5c-0.4-0.3-0.9-0.5-1.3-0.6c-0.6-0.1-1.1-0.1-1.7-0.1H26v10L23,22.9z M26,10.3
          h6.4c1.1,0,2.2-0.1,3.2-0.4c0.7-0.2,1.3-0.7,1.8-1.3c0.4-0.6,0.6-1.3,0.6-2c0-0.5-0.1-1-0.3-1.4c-0.2-0.5-0.5-0.9-0.9-1.2
          c-0.8-0.7-2-1-3.7-1H26V10.3z" fill="" />
        <path d="M45.5,22.9V0.3H54c1.7,0,3.1,0.2,4.1,0.7c1,0.4,1.9,1.2,2.4,2.1c0.6,0.9,0.9,1.9,0.9,3c0,1-0.3,1.9-0.8,2.7
          c-0.6,0.9-1.4,1.6-2.4,2.1c1.2,0.3,2.3,1,3.1,2c0.7,1,1.1,2.2,1.1,3.4c0,1-0.2,2-0.7,2.9c-0.4,0.8-0.9,1.5-1.6,2.1
          c-0.7,0.5-1.6,0.9-2.5,1.1c-1.2,0.3-2.4,0.4-3.6,0.4L45.5,22.9z M48.5,9.8h4.9c1,0,1.9,0,2.8-0.3c0.7-0.2,1.3-0.6,1.7-1.1
          c0.4-0.6,0.6-1.3,0.6-2c0-0.7-0.2-1.4-0.5-2c-0.4-0.6-0.9-1-1.5-1.2C55.8,3.1,54.6,3,53,3h-4.5L48.5,9.8z M48.5,20.2h5.6
          c0.7,0,1.4,0,2-0.1c0.6-0.1,1.2-0.3,1.7-0.6c0.5-0.3,0.9-0.7,1.1-1.3c0.3-0.6,0.5-1.2,0.5-1.9c0-0.8-0.2-1.5-0.6-2.2
          c-0.4-0.6-1.1-1.1-1.8-1.3c-1.1-0.3-2.2-0.4-3.3-0.4h-5.2L48.5,20.2z" fill="" />
        <path d="M64.2,22.9l8.7-22.5H76l9.2,22.5h-3.4L79.2,16h-9.4l-2.5,6.8H64.2z M70.7,13.6h7.6L76,7.4
          c-0.7-1.9-1.2-3.5-1.6-4.7c-0.3,1.5-0.7,2.9-1.2,4.3L70.7,13.6z" fill="" />
        <path d="M102,22.6V0.1h3v11.2l11.2-11.2h4l-9.5,9.1l9.9,13.4h-3.9l-8-11.4l-3.7,3.6v7.8H102z" fill="" />
        <path d="M129.5,22.6v-9.5l-8.7-13h3.6l4.4,6.8c0.8,1.3,1.6,2.5,2.3,3.8c0.7-1.2,1.5-2.5,2.5-4l4.4-6.6h3.5l-9,13v9.5
          H129.5z" fill="" />
        <path d="M102.1,22.6V4.9L90.2,22.6h-3.1V0.1h2.9v17.7l11.9-17.7h3.1v22.5H102.1z" fill="" />
        <path d="M15,0.3h3v13c0,2.3-0.3,4.1-0.8,5.4c-0.5,1.4-1.5,2.5-2.8,3.3c-1.3,0.8-3.1,1.3-5.3,1.3
          c-2.1,0-3.8-0.4-5.2-1.1c-1.3-0.7-2.3-1.8-2.9-3.2c-0.6-1.4-0.9-3.3-0.9-5.6v-13h3v13c0,2,0.2,3.4,0.5,4.3c0.3,0.9,1,1.7,1.9,2.2
          c1,0.5,2.1,0.8,3.3,0.8c2.2,0,3.8-0.5,4.7-1.5c0.9-1,1.4-2.9,1.4-5.7V0.3z" fill="" />
        <path d="M18,24.5H0.3v2.4H18V24.5z" fill="" />
      </g>
    </svg>
  `;

  $('header nav').appendChild(logo);
}

function createMenu() {
  const menu = $_cel('div'),
          ul = $_cel('ul');

  navItems.menu.forEach(item => {
    const li = $_cel('li'),
          anchor = $_cel('a');

    anchor.href = item.path;
    anchor.classList.add('btn');

    if (item.name !== 'wallet') anchor.textContent = item.name;
    else {
    anchor.innerHTML = `${item.name} <i class="material-symbols-outlined">lock</i>`;
    li.classList.add('wallet');
    li.setAttribute('disabled', '');
    }

    li.appendChild(anchor);

    if (pathname === '' && item.name !== 'home') ul.appendChild(li);
    else if (!item.path.includes(pathname)) ul.appendChild(li);
  });

  menu.classList.add('menu');
  menu.appendChild(ul);

  $('header nav').appendChild(menu);

  if (window.innerWidth < 1180) menu.classList.add('toogle');
  window.addEventListener('resize', _ => {
    if (window.innerWidth < 1180) menu?.classList?.add('toogle');
    else menu?.classList?.remove('toogle');
  });
}

function createAccessibility() {
  const menu = $_cel('div'),
          modal = $_cel('div'),
            top = $_cel('div'),
              ico = $_cel('i'),
              close = $_cel('span'),

            text = $_cel('text');

  menu.appendChild(modal);
  menu.classList.add('menu-accessibility');

  modal.appendChild(top);
  modal.appendChild(text);
  modal.classList.add('accessibility');

  top.classList.add('top');
  top.appendChild(ico);
  top.appendChild(close);

  ico.classList.add('fa-solid', 'fa-universal-access');

  close.classList.add('material-symbols-outlined', 'close');
  close.textContent = 'close';
  close.onclick = _ => $('nav .btn.accessibility').click();

  text.classList.add('text');

  text.innerHTML = `
    <h3>PCD - Lei Federal 12.933/2013</h3>
    <p>PCD - Pessoas com Deficiência (PCD) e/ou Portadores de Necessidades Especiais (PNE) (Lei Federal 12.933/2013)</p>

    <p>
      Possuem o benefício da meia-entrada o portador com deficiência (PCD) e/ou portadores de necessidades especiais e 
      o seu acompanhante. Para a compra, retirada e acesso ao evento, é obrigatório apresentar o documento de PCD ou 
      laudo médico e o Documento de Identidade original (RG) ou cópia autenticada, (o acompanhante poderá adquirir os 
        dois ingressos, desde que o mesmo esteja com todos comprovantes em mãos). Caso não seja comprovado o direito a 
        meia-entrada tipo (PCD) o evento/organizador poderá cobrar a diferença do preço da inteira do lote vigente no 
        acesso ao evento.
    </p>
  `;

  $('header nav').appendChild(menu);
}

function createAccount() {
  const menu = $_cel('div');
  menu.classList.add('menu-account');

  if (!useLogged()) {
    const formNav = $_cel('div'),
            close = $_cel('i'),
            wrapper = $_cel('div');
    
    navItems.forms.forEach(form => {
      const fields = $_cel('div'),
            options = $_cel('div'),
              aNav = $_cel('a');

      createForms(form.fields, form.formClass, wrapper, form?.terms);

      if (form.formClass !== 'login') {
        aNav.textContent = 'Fazer login';
        aNav.classList.add('nav-login');

      } else {
        const aHref = $_cel('a');

        aHref.href = 'trocar-senha.html?type=forgot';
        aHref.textContent = 'Esqueci minha senha';
        aNav.textContent = 'Cadastrar';
        aNav.classList.add('nav-register');
        
        options.appendChild(aHref);
      }

      aNav.onclick = sliderForm;
      
      options.classList.add('options');
      fields.classList.add('fields');
      
      options.appendChild(aNav);
      fields.appendChild(options);

      [...wrapper.children].filter(child => {
        if (child.className.includes(form.formClass)) {
          if (form.formClass === 'login') child.classList.add('active');
          return child;
        }
      })[0].appendChild(fields);
    });
    
    close.textContent = 'close';
    close.classList.add('material-symbols-outlined', 'close');

    close.onclick = _ => closeForm(menu)

    wrapper.classList.add('nav-wrapper');
    menu.classList.add('unlogged');
    formNav.classList.add('form-nav');

    formNav.appendChild(close);
    formNav.appendChild(wrapper);

    menu.appendChild(formNav);
    $('header nav').appendChild(menu);

  } else {
    const user = $_cel('div'),
            ul = $_cel('ul');
    
    navItems.account.forEach(item => {
      const li = $_cel('li'),
            options = $_cel('div');

      item.spans.forEach((el, i) => {
        const span = $_cel('span');

        if (el.name === 'Sair') {
          options.innerHTML = item.footer;
          options.classList.add('footer-menu');

          span.onclick = el.onclick;
          span.classList.add('exit');

          li.appendChild(span);

        } else {
          const content = $_cel('div'),
                anchor = $_cel('i');

          if (i < 1) options.classList.add('options');

          content.classList.add('content-option');
          
          if (!el.dropbox) {
            if (el.path) anchor.onclick = _ => window.location.href = `./${el.path}.html`;

            anchor.textContent = 'chevron_right';
            anchor.classList.add('btn', 'material-symbols-outlined');
          
            content.appendChild(span);
            content.appendChild(anchor);
            
          } else {
            const summary = $_cel('summary'),
                  info = $_cel('div')//,
                  /*p = $_cel('p')*/;

            summary.onclick = el.onclick;

            anchor.textContent = 'expand_more';
            anchor.classList.add('btn', 'material-symbols-outlined');

            info.classList.add('info');
            content.classList.add('details');

            if (!options.classList.contains('accordion')) options.classList.add('accordion');

            // info.appendChild(p);

            if (el.path) {
              const p = $_cel('p'),
                    s = $_cel('span'),
                    ico = $_cel('i');

              s.textContent = el.text;

              ico.onclick = _ => window.location.href = `./${el.path}.html`;
              ico.textContent = 'chevron_right';

              ico.classList.add('btn', 'material-symbols-outlined');
              p.classList.add('path');

              p.appendChild(s);
              p.appendChild(ico);
              info.appendChild(p);
            }

            summary.appendChild(span);
            summary.appendChild(anchor);
            
            content.appendChild(summary);
            content.appendChild(info);

            if (el?.menu) info.innerHTML = Object.keys(accountMenu[el.menu]).map(field => accountMenu[el.menu][field]).join('');
          }

          options.appendChild(content);
        }

        span.textContent = el.name;
        li.appendChild(options);
      });

      if (item?.title) {
        const title = $_cel('h3');

        title.textContent = item.title;
        title.classList.add('title');

        li.insertBefore(title, li.children[0]);
      }

      ul.appendChild(li);
    });
    
    user.classList.add('user');
    ul.classList.add('menu-user');

    user.appendChild(ul);
    menu.appendChild(user);
    $('header nav').appendChild(menu);
  }
}

function createIcons() {
  const menu = $_cel('div');

  navItems.icons.forEach(item => {
    const div = $_cel('div');

    if (item.name === 'accessibility') {
      const i = $_cel('i');
      i.classList.add('fa-solid', 'fa-universal-access');
      div.appendChild(i);

    } else {
      const p = $_cel('p'),
            btn = $_cel('div');

      div.textContent = item.icon;

      p.classList.add('shopping-cart-length');
      btn.classList.add('btn');

      div.classList.add('material-symbols-outlined');
      div.appendChild(p);
      div.appendChild(btn);
    }

    if (item.name !== 'cart') {
      if (item.name !== 'accessibility') div.textContent = item.icon;

      div.classList.add('btn');
      div.setAttribute('menu', item?.menu);
    }
    
    div.onclick = item.onclick;
    div.classList.add(item.name);
    menu.classList.add('icons-toogle');

    menu.appendChild(div);
    $('header nav').appendChild(menu);
    [...$_all('.accordion .content-option.details')].forEach(content => setHeight(content));
  });
}

export { createNavbar, createAccount }