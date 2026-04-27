const daysList = document.getElementById('daysList');
const totalMinutes = document.getElementById('totalMinutes');
const doneDays = document.getElementById('doneDays');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resetBtn = document.getElementById('resetBtn');

const STORAGE_KEY = 'myway-30-days';
const DAYS_COUNT = 30;

let days = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

if (days.length === 0) {
  for (let i = 1; i <= DAYS_COUNT; i++) {
    days.push({
      day: i,
      minutes: 0
    });
  }
}

function saveDays() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
}

function renderDays() {
  daysList.innerHTML = '';

  days.forEach((item, index) => {
    const dayCard = document.createElement('div');
    dayCard.classList.add('day');

    if (item.minutes > 0) {
      dayCard.classList.add('day--done');
    }

    const dayNumber = document.createElement('span');
    dayNumber.classList.add('day__number');
    dayNumber.textContent = `День ${item.day}`;

    const input = document.createElement('input');
    input.classList.add('day__input');
    input.type = 'number';
    input.min = '0';
    input.placeholder = 'минуты';
    input.value = item.minutes || '';

    const status = document.createElement('span');
    status.classList.add('day__status');
    status.textContent = item.minutes > 0 ? '✓' : '';

    input.addEventListener('input', () => {
      days[index].minutes = Number(input.value);
      saveDays();
      renderDays();
      updateSummary();
    });

    dayCard.append(dayNumber, input, status);
    daysList.append(dayCard);
  });
}

function updateSummary() {
  const total = days.reduce((sum, item) => sum + item.minutes, 0);
  const completed = days.filter((item) => item.minutes > 0).length;
  const percent = Math.round((completed / DAYS_COUNT) * 100);

  totalMinutes.textContent = total;
  doneDays.textContent = `${completed} / ${DAYS_COUNT}`;
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
}

resetBtn.addEventListener('click', () => {
  const isConfirmed = confirm('Точно сбросить весь прогресс?');

  if (!isConfirmed) {
    return;
  }

  days = days.map((item) => {
    return {
      day: item.day,
      minutes: 0
    };
  });

  saveDays();
  renderDays();
  updateSummary();
});

renderDays();
updateSummary();