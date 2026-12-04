/**
 * Switch active study note tab panel.
 * Supports explicit button argument or fallback to matching onclick attribute.
 *
 * @param {string} id - Target panel element ID
 * @param {HTMLElement} [btn] - Clicked tab button element
 */
function show(id, btn) {
  document.querySelectorAll('.panel').forEach((panel) => {
    panel.classList.remove('active');
  });

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.remove('active');
  });

  const targetPanel = document.getElementById(id);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }

  const activeBtn =
    btn ||
    (typeof event !== 'undefined' && event && event.currentTarget) ||
    document.querySelector(`.tab[onclick*="show('${id}')"]`);

  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}
