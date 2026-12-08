(() => {
  const DEFAULT_SPEED = 1000;
  const ACTIVE_CLASS = 'rotator__case_active';
  const CASE_SELECTOR = '.rotator__case';
  const ROTATOR_SELECTOR = '.rotator';

  function getActiveIndex(cases) {
    return cases.findIndex((item) => item.classList.contains(ACTIVE_CLASS));
  }

  function getCaseSpeed(activeCase) {
    const speed = Number(activeCase.dataset.speed);

    return speed > 0 ? speed : DEFAULT_SPEED;
  }

  function applyCaseStyle(activeCase) {
    const color = activeCase.dataset.color;

    if (color) {
      activeCase.style.color = color;
    }
  }

  function activateCase(cases, index) {
    const activeCase = cases[index];

    activeCase.classList.add(ACTIVE_CLASS);
    applyCaseStyle(activeCase);
  }

  function deactivateCase(cases, index) {
    cases[index].classList.remove(ACTIVE_CLASS);
  }

  function startRotation(rotator) {
    const cases = Array.from(rotator.querySelectorAll(CASE_SELECTOR));

    if (cases.length === 0) {
      return;
    }

    let activeIndex = getActiveIndex(cases);

    if (activeIndex === -1) {
      activeIndex = 0;
    }

    applyCaseStyle(cases[activeIndex]);

    if (cases.length < 2) {
      return;
    }

    const showNextCase = () => {
      const speed = getCaseSpeed(cases[activeIndex]);

      setTimeout(() => {
        deactivateCase(cases, activeIndex);
        activeIndex = (activeIndex + 1) % cases.length;
        activateCase(cases, activeIndex);
        showNextCase();
      }, speed);
    };

    showNextCase();
  }

  function initRotators() {
    const rotators = document.querySelectorAll(ROTATOR_SELECTOR);

    rotators.forEach((rotator) => startRotation(rotator));
  }

  initRotators();
})();
