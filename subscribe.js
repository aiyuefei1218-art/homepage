const copyButton = document.querySelector('#copy-feed');
const feedAddress = document.querySelector('#feed-url');
const copyStatus = document.querySelector('#copy-status');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(feedAddress.value);
    copyStatus.textContent = '地址已复制。请在 RSS 阅读器中添加订阅。';
  } catch {
    feedAddress.focus();
    feedAddress.select();
    copyStatus.textContent = '订阅地址已选中，请手动复制。';
  }
});
