(() => {
  const demo = document.querySelector('.solar-example');
  const controls = demo.querySelector('.sky-controls');
  const lineB = demo.querySelector('.cloud-line');
  const labelB = document.getElementById('site-b-sky');
  const comparison = document.getElementById('comparison');

  // Illustrative curves with a common history. Only site B's weather changes.
  const scenarios = {
    cloudy: {
      path: lineB.getAttribute('d'),
      text: comparison.textContent
    },
    passing: {
      path: 'M200 82C229 93 246 147 278 140S326 83 348 48C363 24 378 14 400 14C471 14 526 38 600 70',
      text: '10 时后，云层短暂遮住站点 B，功率随之下降。临近中午，云层移开，站点 B 的功率逐渐回升，再次接近站点 A。'
    },
    clear: {
      path: demo.querySelector('.clear-line').getAttribute('d'),
      text: '两站都保持晴朗。假设组件面积、转换效率和光照条件相同，两条功率曲线重合，都在中午前后达到峰值。'
    }
  };

  function update() {
    const selected = controls.querySelector('input:checked');
    const scenario = scenarios[selected.value];
    demo.dataset.sky = selected.value;
    labelB.textContent = selected.nextElementSibling.textContent;
    lineB.setAttribute('d', scenario.path);
    comparison.textContent = scenario.text;
  }

  controls.addEventListener('change', update);
  controls.hidden = false;
  update();
})();
