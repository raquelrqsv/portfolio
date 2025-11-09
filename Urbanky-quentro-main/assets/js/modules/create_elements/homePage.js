import { $ } from '../../main.js';
import { addSection } from './categories.js';
import { addHeroSlider, listEvents } from './events.js';
import { useEventsData } from '../utils/hooks/useEventData.js';
import { useCartListData } from '../utils/hooks/user/useShoppingCart.js';
import { besteOfTheCity, categories } from '../../../__mocks__/categories_best_city.js';
import { checkShop } from '../controls/controllerHome.js';

export function createHomePage() {
  const { events } = useEventsData(),
  
  newCategories = categories.reduce((newList, category) => {
    const aux = events.sort(({ event_name }) => event_name === 'Rock in Rio' ? -1 : 0).reduce((newEvents, event) => {
      event.category.toLowerCase().replace('event ', '').split(' ').forEach(item =>
        (category.class.toLowerCase().includes(item) || category.title.toLowerCase().includes(item)) &&
          newEvents.push(event));
  
      return newEvents;
    }, []);
    
    newList.push({ category: category, events: aux });
    return newList;
  }, []);
  
  addHeroSlider(listEvents());
  addSection('go-category', categories, 'Categorias');
  addSection('highlights', events.filter(event => event.sponsorship), 'Destaques');
  addSection('best-city', besteOfTheCity, 'Melhor da Cidade');
  
  newCategories?.filter(item => item.events.length)?.forEach(item => item.category !== 'best-city' && addSection(item.category.class, item.events, item.category.title));
  
  useCartListData().cartList?.forEach(item => checkShop(item.id));
}


  // const { events } = useEventsData();
        
  // addHeroSlider(listEvents());
  // addSection('go-category', categories, 'Categorias');
  // addSection('highlights', events.filter(event => event.sponsorship), 'Destaques');
  // addSection('best-city', besteOfTheCity, 'Melhor da Cidade');
  
  // categories.forEach(category => {
  //   category.class !== 'best-city' && addSection(
  //     category.class,
  //     events.reduce((newList, event) => {
  //       event.category.toLowerCase().replace('event ', '').split(' ').forEach(item =>
  //         (category.class.toLowerCase().includes(item) || category.title.toLowerCase().includes(item)) &&
  //           newList.push(event));
        
  //       return newList;
  //     }, []),
  //     category.title
  //   )
  // });
  
  // useCartListData().cartList?.forEach(item => checkShop(item.id));