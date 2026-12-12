// Use the original figure at reading size, one panel at a time on narrow screens.
const plot = document.querySelector('#figure-roc > a, .lesson-figure > a');
const label = document.createElement('label');
label.className = 'roc-switch';
label.textContent = '查看分图';
const panels = document.createElement('select');
const names = ['内部验证 ROC', '外部验证 ROC', '验证结果比较', '内部评分分布', '外部评分分布', '阈值与判错人数'];
names.forEach((name, i) => panels.add(new Option((i + 1) + ' / 6　' + name, i)));
label.append(panels);
plot.before(label);
plot.classList.add('roc-window');
function displayPanel() {
  const index = panels.selectedIndex;
  plot.style.setProperty('--panel-left', (-100 * (index % 3)) + '%');
  plot.style.setProperty('--panel-top', index < 3 ? '-23.5%' : '-122%');
}
panels.addEventListener('change', displayPanel);
displayPanel();
