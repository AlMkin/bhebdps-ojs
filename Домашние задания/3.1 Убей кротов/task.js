(() => {
  const holeCount = 9;
  const hitsToWin = 10;
  const missesToLose = 5;
  const deadCounter = document.getElementById('dead');
  const lostCounter = document.getElementById('lost');

  function getHole(index) {
    return document.getElementById(`hole${index}`);
  }

  function handleHoleClick(event) {
    const hasMole = event.currentTarget.classList.contains('hole_has-mole');
    const counter = hasMole ? deadCounter : lostCounter;
    const score = Number(counter.textContent) + 1;
    const limit = hasMole ? hitsToWin : missesToLose;
    counter.textContent = score;

    if (score === limit) {
      alert(hasMole ? 'Победа!' : 'Вы проиграли!');
      deadCounter.textContent = '0';
      lostCounter.textContent = '0';
    }
  }

  for (let i = 1; i <= holeCount; i += 1) {
    getHole(i).addEventListener('click', handleHoleClick);
  }
})();
