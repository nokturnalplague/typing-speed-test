import { changeMain } from './changeMain.js';
import { formatTime } from './handleStats.js';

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
    const timeValue = value === 'pass' ? 0 : Number(value);
    timeEl.innerText = formatTime(timeValue);
  }

  /* DIFFICULTY */

  const difficulties = document.querySelectorAll(
    '.difficulty-desktop input[type="radio"]',
  );
  const difficultyMobile = document.querySelector('.difficulty-mobile');

  function setDifficulty(value) {
    difficulties.forEach((difficulty) => {
      difficulty.checked = difficulty.id === value;
    });
    difficultyMobile.value = value;
    updateText(value);
  }

  difficulties.forEach((difficulty) => {
    difficulty.addEventListener('change', (e) => {
      setDifficulty(e.currentTarget.id);
    });
  });

  difficultyMobile.addEventListener('change', (e) => {
    setDifficulty(e.currentTarget.value);
  });

  setDifficulty('easy');

  /* MODE */

  const modes = document.querySelectorAll('.mode-desktop input[type="radio"]');
  const modeMobile = document.querySelector('.mode-mobile');
  const timeDuration = document.querySelector('#duration');

  function setMode(value) {
    const currentMode = value === 'pass' ? 'pass' : 'timed';
    if (currentMode === 'timed') {
      timeDuration.value = value;
    }
    modes.forEach((mode) => {
      mode.checked = mode.id === currentMode;
    });
    modeMobile.value = value;
    updateTime(value);
  }

  modes.forEach((mode) => {
    mode.addEventListener('change', (e) => {
      setMode(e.currentTarget.id === 'pass' ? 'pass' : timeDuration.value);
    });
  });

  timeDuration.addEventListener('change', (e) => {
    setMode(e.currentTarget.value);
  });

  modeMobile.addEventListener('change', (e) => {
    setMode(e.currentTarget.value);
  });

  setMode(timeDuration.value);

  return true;
}

export { initialLoad };
