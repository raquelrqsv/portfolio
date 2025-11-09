import { $, $_all } from '../../main.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';

export function changePasswordPage() {
  const params = new URLSearchParams(window.location.search);

  if (!params.get('type')) window.history.back();
}