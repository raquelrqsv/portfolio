import { deleteAssessment, getAssessment, insertAssessment } from '../../../services/user/assessment.js';
import { addUserAttribute } from '../../changeObjAttribute.js';
import { useUserData } from './useUserData.js';

const stars = JSON.parse(sessionStorage.getItem('stars')) || [],

      setStars = data => {
        let add = false;

        if (stars.length < 1) add = true;
        else {
          for (let i = 0; i < stars.length; i++) {
            if (stars[i].event_id !== data.event_id) add = true;
            else {
              add = false;
              break;
            }
          };
        }

        if (add) stars.push(data);
        else if (stars.length > 0) stars.filter(star => star.event_id === data.event_id)[0].assessment = data.assessment;

        sessionStorage.setItem('stars', JSON.stringify(stars));
      },

      getStars = () => ({ stars: stars });

async function useInsertAssessment(obj) {
  addUserAttribute(obj);

  const { status, message } = await insertAssessment(obj);
  return { status: status, message: message };
}

async function useGetAssessment() {
  const { data, status, message } = await getAssessment(useUserData());
  status && data.forEach(newData => setStars(newData));
  return { status: status, message: message };
}

async function useDeleteAssessment(obj) {
  const { status, message } = await deleteAssessment(obj);

  if (status) {
    for (let i = 0; i < stars.length; i++) {
      if (stars[i].event_id === obj.event_id) {
        stars.splice(i, 1);
        sessionStorage.setItem('stars', JSON.stringify(stars));
        break;
      }
    }
  }
  return { status: status, message: message };
}

export {
  getStars,
  setStars,
  useInsertAssessment,
  useGetAssessment,
  useDeleteAssessment
}