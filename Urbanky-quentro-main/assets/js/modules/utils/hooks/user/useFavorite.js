import { createFavorite, deleteFavorite, getFavorite } from '../../../services/user/favorite.js';
import { addUserAttribute } from '../../changeObjAttribute.js';
import { useUserData } from './useUserData.js';

const likes = JSON.parse(sessionStorage.getItem('likes')) || [],

      setLikes = data => {
        let add = false;

        if (likes.length < 1) add = true;
        else {
          for (let i = 0; i < likes.length; i++) {
            if (likes[i].event_id !== data.event_id) add = true;
            else {
              add = false;
              break;
            }
          };
        }

        add && likes.push(data);
        sessionStorage.setItem('likes', JSON.stringify(likes));
      },

      getLikes = () => ({ likes: likes });

async function useFavorite(obj) {
  addUserAttribute(obj);

  const res = { status: false, message: '' },
        create = await createFavorite(obj);

  if (!create.status) for (const field in create) res[field] = create[field];
  else {
    const get = await useGetFavorite(obj);
    for (const field in get) res[field] = get[field];
  }

  return { status: res.status, message: res.message };
}

async function useGetFavorite(obj) {
  const { data, status, message } = await getFavorite(obj || useUserData());
  status && data.forEach(newData => setLikes(newData));
  return { status: status, message: message };
}

async function useDeleteFavorite(obj) {
  addUserAttribute(obj);

  const { status, message } = await deleteFavorite(obj);

  if (status) {
    for (let i = 0; i < likes.length; i++) {
      if (likes[i].event_id === obj.event_id) {
        likes.splice(i, 1);
        sessionStorage.setItem('likes', JSON.stringify(likes));
        break;
      }
    }
  }

  return { status: status, message: message };
}

export {
  getLikes,
  setLikes,
  useFavorite,
  useGetFavorite,
  useDeleteFavorite
}