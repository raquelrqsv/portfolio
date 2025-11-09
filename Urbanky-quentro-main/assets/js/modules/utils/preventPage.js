import { $ } from '../../main.js';
import { useLogged } from './hooks/user/useUserData.js';

export function preventPage(path) {
  if (!useLogged()) $('nav .account').click();
  else window.location.href = path;
}