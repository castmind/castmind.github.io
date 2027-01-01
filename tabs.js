// Display all sections when scripting is unavailable.
function setupViews(tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  if (tabs.length === 0) return;

  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  function selectView(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectView(i));
    tab.addEventListener("keydown", event => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectView(next);
      tabs[next].focus();
    });
  });
  selectView(0);
  tablist.hidden = false;
}

document.querySelectorAll('[role="tablist"]').forEach(setupViews);
