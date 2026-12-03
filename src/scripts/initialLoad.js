import { changeMain } from './changeMain.js';

async function getData() {
  try {
    const response = await fetch(new URL('../data/data.json', import.meta.url));

    if (!response.ok) {
      throw new Error(response.status);
    }

    return await response.json();
  } catch (err) {
    console.log(err);
    return null;
  }
}

async function initialLoad() {
  const data = await getData();

  if (!data) {
    changeMain('err');
    return false;
  }

  const best = localStorage.getItem('best');
  const wpm = localStorage.getItem('wpm');
  const acc = localStorage.getItem('acc');

  const bestEl = document.querySelector('#best');
  bestEl.innerText = best ? `${best} WPM` : '-- WPM';

  /* TEXT */

  const textEl = document.querySelector('#text');

  function updateText(value) {
    const passages = data[value];
    const len = passages.length;
    const number = Math.floor(Math.random() * len);

    const text = passages[number].text;
    textEl.innerText = text;
  }

  /* STATS */

  const wpmEl = document.querySelector('#wpm');
  wpmEl.innerText = wpm ? wpm : '0';

  const accEl = document.querySelector('#acc');
  accEl.innerText = acc ? `${acc}%` : '0%';

  const timeEl = document.querySelector('#time');

  function updateTime(value) {
    if (value === '60' || value === '60s') {
      timeEl.innerText = '1:00';
    } else if (value === '90' || value === '90s') {
      timeEl.innerText = '1:30';
    } else if (value === '120' || value === '120s') {
      timeEl.innerText = '2:00';
    } else {
      timeEl.innerText = '0:00';
    }
  }

  /* DIFFICULTY */

  if (window.innerWidth > 1250) {
    const difficulties = document.querySelectorAll(
      '.difficulty-desktop input[type="radio"]',
    );

    if (difficulties.length) {
      const initial = difficulties[0];
      initial.checked = true;
      updateText(initial.id);

      difficulties.forEach((difficulty) => {
        difficulty.addEventListener('change', (e) => {
          updateText(e.currentTarget.id);
        });
      });
    }
  } else {
    const difficultiesEl = document.querySelector('.difficulty-mobile');
    const difficulties = Array.from(difficultiesEl.options);

    if (difficulties.length) {
      const initial = difficulties[0];
      initial.selected = true;
      updateText(initial.value);

      difficultiesEl.addEventListener('change', (e) => {
        updateText(e.currentTarget.value);
      });
    }
  }

  /* MODE */

  if (window.innerWidth > 1250) {
    const modes = document.querySelectorAll(
      '.mode-desktop input[type="radio"]',
    );
    const timeDurationEl = document.querySelector('#duration');
    const timeDuration = Array.from(timeDurationEl);

    if (modes.length) {
      const initial = modes[0];
      initial.checked = true;
      if (initial.id === 'timed') {
        const initialTime = timeDuration[0];
        initialTime.selected = true;
        updateTime(initialTime.value);
      }

      modes.forEach((mode) => {
        mode.addEventListener('change', (e) => {
          if ((e.currentTarget.id = 'pass')) {
            updateTime('pass');
          }
        });
      });

      timeDurationEl.addEventListener('change', (e) => {
        updateTime(e.currentTarget.value);
      });
    }
  } else {
    const modesEl = document.querySelector('.mode-mobile');
    const modes = Array.from(modesEl.options);

    if (modes.length) {
      const initial = modes[0];
      initial.selected = true;
      updateTime(initial.value);

      modesEl.addEventListener('change', (e) => {
        updateTime(e.currentTarget.value);
      });
    }
  }

  return true;
}

export { initialLoad };
