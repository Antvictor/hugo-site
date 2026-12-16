import { init } from '@waline/client';

const el = document.querySelector('#waline');

if (el) {
  init({
    el,
    serverURL: el.dataset.serverUrl,
    path: el.dataset.path,
    lang: el.dataset.lang || 'zh-CN',
    pageview: true
  });
}

