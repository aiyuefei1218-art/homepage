const petals = document.querySelector('.petals');
for (let index = 0; index < 9; index++) {
  const petal = document.createElement('i');
  petal.style.transform = 'rotate(' + index * 40 + 'deg)';
  petals.append(petal);
}
const descriptions = {
  form: '一组围绕圆与线条展开的海报练习。尝试用黑色等距曲线和明亮的底色，让静止的图形产生运动感。',
  lake: '用一幅山间湖景作为风景摄影的占位图。平静的倒影和远处的山脊，把视线引向画面深处。',
  notes: '一本装着散步随想的小册子。封面用暖色纸张和简洁的文字，留出像手写笔记一样轻松的空间。'
};
const dialog = document.querySelector('dialog');
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    document.getElementById('detail-cover').replaceChildren(button.querySelector('.cover').cloneNode(true));
    document.getElementById('detail-title').textContent = button.querySelector('.caption strong').textContent;
    document.getElementById('detail-text').textContent = descriptions[button.dataset.project];
    dialog.showModal();
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
