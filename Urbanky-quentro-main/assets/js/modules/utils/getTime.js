export function startCounting() {
  const countDownDate = new Date();
  const newCountDown = new Date(countDownDate.getTime() + 1 * 60000);

  const x = setInterval(() => {
    const now = new Date().getTime();
    const distance = newCountDown - now;

    // const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    // const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (distance < 0) {
      clearInterval(x);
    }

    console.log(Math.floor((distance % (1000 * 60)) / 1000))
  }, 1000);
}