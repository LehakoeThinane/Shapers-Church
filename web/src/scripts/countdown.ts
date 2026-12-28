// Ticks the countdown (components/Countdown.astro) every second and removes it once the moment arrives.
const section = document.querySelector<HTMLElement>('[data-countdown]');

if (section) {
  const target = new Date(section.dataset.countdown!).getTime();
  let timer: number | undefined;

  const tick = () => {
    const left = Math.ceil((target - Date.now()) / 1000);
    if (left <= 0) {
      window.clearInterval(timer);
      section.remove();
      return;
    }
    const values: Record<string, number> = {
      days: Math.floor(left / 86400),
      hours: Math.floor(left / 3600) % 24,
      minutes: Math.floor(left / 60) % 60,
      seconds: left % 60,
    };
    for (const el of section.querySelectorAll<HTMLElement>('[data-unit]')) {
      el.textContent = String(values[el.dataset.unit!]).padStart(2, '0');
    }
  };

  timer = window.setInterval(tick, 1000);
  tick();
}
