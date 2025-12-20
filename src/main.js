import Accordion from 'accordion-js';
import 'accordion-js/dist/accordion.min.css';

const refs = {
  btnEl: document.querySelector('.hide-btn'),
  thumbEl: document.querySelector('.notes-thumb'),
  trigger: document.querySelector('.ac-trigger'),
};

const acc = new Accordion('.acccc');

acc.openAll();

refs.btnEl.addEventListener('click', () => {
  acc.toggle(0);
});
