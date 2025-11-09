import { $, $_all, $_cel, pathname } from '../main.js';
import { useEventsData } from './utils/hooks/useEventData.js';

let allow = true;

function clickBTN(event) {
  if (
    event.target.classList.contains('btn') ||
    event.target.parentElement.classList.contains('btn')
  ) {
    const ANIMATION_SPEED = 1000,
          ripple = $_cel('div');

    let x = event.layerX,
        y = event.layerY;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    event.target.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), ANIMATION_SPEED);
  }

}


function openAccordion(event) {
  const last = $('.accordion .details[open]'),
        currentEl = event.target.parentElement;

  if (last && last !== currentEl) closeAccordion(last);
  if (currentEl.getAttribute('open') === '') closeAccordion(currentEl);
  else {
    currentEl.setAttribute('open', '');
    currentEl.style.maxHeight = `calc(${[...currentEl.children].reduce((sum, child) => sum += child.offsetHeight, 0)}px + (var(--size20-5)))`;
  }
}
  
function closeAccordion(element) {
  element?.removeAttribute('open');
  element.style.maxHeight = `${element.children[0].offsetHeight}px`;
}

function setHeight(details) {
  details.style.maxHeight = `${details.children[0].offsetHeight}px`;
  window.addEventListener('resize', _ => details.style.maxHeight = `${details.children[0].offsetHeight}px`);
}



function ctrlScroll(compare, anchor) {
  anchor.onclick = _ => window.scrollTo(0, 0);
  backPosition(compare, anchor);

  window.addEventListener('scroll', _ => {
    if (window.pageYOffset >= 2300) anchor.classList.add('active');
    else anchor.classList.remove('active');
  });

  window.addEventListener('resize', _ => backPosition(compare, anchor));

  function backPosition(compare, anchor) {
    if (compare.offsetLeft > 0) anchor.style.right = `${compare.offsetLeft + addPX()}px`;
    else anchor.style.right = `${compare.offsetLeft + 10}px`;
  }

  function addPX() {
    if (pathname.includes('pagamento') || pathname.includes('carrinho')) return 11;
    return 0;
  }
}

function slidingHero(slider) {
  const swipe = new Hammer($('.hero .swipe'));

  slider.onclick = event => slide(event.target);
  swipe.on('swipeleft', next);
  swipe.on('swiperight', prev);
  
  function slide(element) {
    if (allow) {
      /* Next slide */
      if ($('.next').contains(element)) next();

      /* Previous slide */
      else if ($('.prev').contains(element)) prev();

      else if (element.classList.contains('banner')) {
        const event = useEventsData().events.filter(event => event.id === element.parentElement.parentElement.getAttribute('event_id'))[0];

        if (event && event.category.toLowerCase().includes('event')) goToBuyEvent(event.id);
      }
    }
  }

  function next() {
    allow = false;
    $('.hide').classList.remove('hide');

    $('.prev').classList.add('hide');
    $('.prev').classList.remove('prev');

    $('.act .banner .icons').classList.add('disabled');
    $('.act .banner .icons').classList.remove('active');
    $('.act .banner .icons .open').classList.remove('active');
    $('.act').classList.add('prev');
    $('.act').classList.remove('act');
    
    $('.next .banner .icons').classList.remove('disabled');
    $('.next').classList.add('act');
    $('.next').classList.remove('next');

    $('.new-next').classList.add('next');
    $('.new-next').classList.remove('new-next');
    
    slider.children[[...slider.children].indexOf($('.next')) + 1]?.classList.add('new-next');
    slider.appendChild(slider.children[0]);
    changeColor();

    setTimeout(_ => allow = true, 1000);
  }

  function prev() {
    allow = false;
    $('.new-next').classList.remove('new-next');

    $('.next').classList.add('new-next');
    $('.next').classList.remove('next');

    $('.act .banner .icons').classList.add('disabled');
    $('.act .banner .icons').classList.remove('active');
    $('.act .banner .icons .open').classList.remove('active');
    $('.act').classList.add('next');
    $('.act').classList.remove('act');
    
    $('.prev .banner .icons').classList.remove('disabled');
    $('.prev').classList.add('act');
    $('.prev').classList.remove('prev');

    $('.hide').classList.add('prev');
    $('.hide').classList.remove('hide');
    
    slider.insertBefore(slider.children[slider.children.length -1], slider.children[0]);
    slider.children[[...slider.children].indexOf($('.prev')) - 1]?.classList.add('hide');
    changeColor();

    setTimeout(_ => allow = true, 1000);
  }
}

function slindingCategories(section) {
  const swipe = new Hammer($(`${section} .container .wrapper`)),
        width = swipe.element.offsetWidth,
        slider = swipe.element.children[2],
        limit = parseInt(width / (swipe.element.children[2].children[0].offsetWidth + 30));
        
  let left = -(section === '.go-category' ? $('[title="shows-events"]') : (slider?.children[limit]) || slider.children[0]).offsetLeft;

  slider.style.left = `${left}px`;
  
  swipe.on('swipeleft', () => allow && next());
  swipe.on('swiperight', () => allow && prev());
  slider.onclick = event => slide(event.target);
  
    function slide(element) {
      if (allow) {
        if (element.parentElement.getAttribute('title')) {
          if (element.parentElement.parentElement.parentElement.children[0].textContent !== 'Melhor da Cidade')
            window.scrollBy(0, $(`.${element.parentElement.getAttribute('title')}`).getBoundingClientRect().y - (window.innerHeight / 6));

        } else if (element.classList.contains('banner')) goToBuyEvent(useEventsData().events.filter(event => event.id === element.parentElement.getAttribute('event_id'))[0].id);
      }
    }
  
  function next() {
    if (limit < slider.children.length) {
      allow = false
      left = left - slider.children[limit].offsetLeft;
      slider.style.transition = 'var(--slider)';
      
      for (let i = 0; i < limit; i++) slider.appendChild(slider.children[i].cloneNode(true));
  
      slider.style.left = `${left}px`;
  
      setTimeout(() => {
        slider.removeAttribute('style');
  
        for (let i = 0; i < limit; i++) {
          left = left + slider.children[i].offsetWidth + 30;
          slider.children[0].remove();
        }
  
        allow = true;
        slider.style.left = `${left}px`;
      }, 751);
    }
  }

  function prev() {
    if (limit < slider.children.length) {
      allow = false;
      left = left + slider.children[limit].offsetLeft;
      slider.style.transition = 'var(--slider)';
  
      slider.style.left = `${left}px`;
  
      setTimeout(() => {
        slider.removeAttribute('style');
      
        for (let i = 0; i < limit; i++) {
          slider.insertBefore(slider.children[slider.children.length - 1], slider.children[0]);
          left = left - slider.children[i].offsetWidth - 30;
        }
  
        allow = true;
        slider.style.left = `${left}px`;
      }, 751);
    }
  }
}

function sliderDate(event_id, type) {
  let index = 0;

  const wrapper = $(`div[event_id="${event_id}"] .wrapper .dates#${type}`)?.parentElement,
        slider = wrapper.children[2],
        dataWidth = pathname.includes('carrinho') ? 50 : 132,
        limit = parseInt((wrapper.offsetWidth > 0 ? wrapper : ($(`input[id="${event_id}"]`))?.nextSibling?.nextSibling)?.offsetWidth / dataWidth),
        
        prev = wrapper.children[0],
        next = wrapper.children[1];

  prev.onclick = () => {
      slider.style.left = `${slider.offsetLeft + (dataWidth + 4)}px`;
      index -= limit - 1;

      if (index < slider.children.length - 2) next.classList.remove('disabled');
      if (index < 1) prev.classList.add('disabled');
  };

  next.onclick = () => {
      slider.style.left = `${slider.offsetLeft - (dataWidth + 4)}px`;
      index += limit - 1;
      
      if (index > 0) prev?.classList?.remove('disabled');
      if (index >= slider.children.length - 2) next.classList.add('disabled');
  };

  if (limit < slider.children.length) {
    wrapper.classList.remove('limited');
    next.classList.remove('disabled');

    slider.style.left = '40px';

  } else {
    if (!pathname.includes('carrinho')) wrapper.classList.add('limited');
    
    next.classList.add('disabled');
    prev.classList.add('disabled');
  }
}

function changeColor(before) {
  const body = document.body;

  if (before) {
    if (body.classList.contains('primary')) {
      body.classList.remove('primary');
      body.classList.add('ternary');

    } else if (body.classList.contains('secondary')) {
      body.classList.remove('secondary');
      body.classList.add('primary');
      
    } else {
      body.classList.remove('ternary');
      body.classList.add('secondary');
    }
  } else {
    if (body.classList.contains('primary')) {
      body.classList.remove('primary');
      body.classList.add('secondary');

    } else if (body.classList.contains('secondary')) {
      body.classList.remove('secondary');
      body.classList.add('ternary');
      
    } else {
      body.classList.remove('ternary');
      body.classList.add('primary');
    }
  }
}

function goToBuyEvent(event_id) {
  window.history.replaceState({ reload: true }, '', '');
  window.history.pushState({ reload: true }, '', `./compra-de-evento.html?event_id=${event_id}`);
  window.location.reload();
}

export {
  clickBTN,
  ctrlScroll,
  openAccordion,
  setHeight,
  slindingCategories,
  sliderDate,
  slidingHero
}