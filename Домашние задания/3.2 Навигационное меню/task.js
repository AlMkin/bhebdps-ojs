(() => {
  function handleMenuClick(event) {
    const link = event.currentTarget;
    const submenu = link.closest('.menu__item').querySelector(':scope > .menu_sub');

    if (!submenu) {
      return;
    }

    const menu = link.closest('.menu_main');
    const openSubmenus = menu.querySelectorAll('.menu_sub.menu_active');

    for (const openSubmenu of openSubmenus) {
      if (openSubmenu !== submenu) {
        openSubmenu.classList.remove('menu_active');
      }
    }

    submenu.classList.toggle('menu_active');
    return false;
  }

  for (const link of document.querySelectorAll('.menu_main .menu__link')) {
    link.onclick = handleMenuClick;
  }
})();
