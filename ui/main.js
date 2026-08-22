import { getCoreMessage } from '../core/logic.js';

const app = document.getElementById('app');
if (app) {
  app.textContent = `UI 展示：${getCoreMessage()}`;
}
