const addHours = date => date.getHours() + Math.floor((date.getMinutes() + 5) / 60) < 10 ? `0${ date.getHours() + Math.floor((date.getMinutes() + 5) / 60)}` :  date.getHours() + Math.floor((date.getMinutes() + 5) / 60),
      addMinutes = date => (date.getMinutes() + 5) % 60 < 10 ? `0${(date.getMinutes() + 5) % 60}` : (date.getMinutes() + 5) % 60;

const weekDay = (dateEvent = '', full = false) => {
  if (dateEvent === '') return '';

  let week = [
    full ? 'Domingo' : 'DOM',
    full ? 'Segunda' : 'SEG',
    full ? 'Terça' : 'TER',
    full ? 'Quarta' : 'QUA',
    full ? 'Quinta' : 'QUI',
    full ? 'Sexta' : 'SEX',
    full ? 'Sábado' : 'SAB'
  ];

  const arrDate = dateEvent.split('/').reverse();
  const date = new Date(arrDate[0], arrDate[1] - 1, arrDate[2]);
  const day = date.getDay();

  return week[day];
};

const getMonth = el => {
  const num = el?.begin_date?.substr(3, 2);

  switch (num) {
    case '01': return 'JAN';
    case '02': return 'FEV';
    case '03': return 'MAR';
    case '04': return 'ABR';
    case '05': return 'MAI';
    case '06': return 'JUN';
    case '07': return 'JUL';
    case '08': return 'AGO';
    case '09': return 'SET';
    case '10': return 'OUT';
    case '11': return 'NOV';
    case '12': return 'DEZ';
    default: return `${new Date().getFullYear() + 1}`;
  }
};

const getMonthExtensive = el => {
  switch (el.toLowerCase()) {
    case '01': return 'Janeiro';
    case 'jan': return 'Janeiro';
    
    case '02': return 'Fevereiro';
    case 'fev': return 'Fevereiro';
    
    case '03': return 'Março';
    case 'mar': return 'Março';
    
    case '04': return 'Abril';
    case 'abr': return 'Abril';
    
    case '05': return 'Maio';
    case 'mai': return 'Maio';
    
    case '06': return 'Junho';
    case 'jun': return 'Junho';
    
    case '07': return 'Julho';
    case 'jul': return 'Julho';
    
    case '08': return 'Agosto';
    case 'ago': return 'Agosto';
    
    case '09': return 'Setembro';
    case 'set': return 'Setembro';
    
    case '10': return 'Outubro';
    case 'out': return 'Outubro';
    
    case '11': return 'Novembro';
    case 'nov': return 'Novembro';
    
    default: return 'Dezembro';
  }
};

function getDateExtensive(date, half) {
  try {
    const data = date.substr(0, 10).split('/');
    data[1] = getMonthExtensive(data[1]);
  
    if (half) return data.slice(0, 2).join(' de ');
    else return data.join(' de ');

  } catch {
    return 'Em breve';
  }
}

function currentDate() {
  const date = new Date(),
        day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate(),
        month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1,
        year = date.getFullYear(),
        hours = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours(),
        minutes = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes(),
        seconds = date.getSeconds() < 10 ? `0${date.getSeconds()}` : date.getSeconds();

  return {
    date: `${day}/${month}/${year}`,
    time: `${hours}/${minutes}/${seconds}`,
    pix_expiration: `${year}-${month}-${day} ${addHours(date)}:${addMinutes(date)}:${seconds}`
  }
}

export {
  addHours,
  addMinutes,
  currentDate,
  getDateExtensive,
  getMonth,
  getMonthExtensive,
  weekDay
}