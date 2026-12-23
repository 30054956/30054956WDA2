// Use the date printed on the homepage as the launch time.
const launch = document.querySelector('.launch');
const deadline = Date.parse(launch.querySelector('time').dateTime);
const timer = launch.querySelector('.countdown');

function updateClock() {
  const left = Math.ceil((deadline - Date.now()) / 1000);
  if (left <= 0) {
    launch.textContent = 'Drop 001 is out now.';
    return;
  }

  const days = Math.floor(left / 86400);
  const hours = Math.floor(left / 3600) % 24;
  const minutes = Math.floor(left / 60) % 60;
  const values = [days, hours, minutes, left % 60];
  timer.querySelectorAll('b').forEach((number, i) => {
    number.textContent = String(values[i]).padStart(2, '0');
  });
  timer.hidden = false;
  setTimeout(updateClock, 1000);
}
updateClock();
