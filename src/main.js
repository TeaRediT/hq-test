import Accordion from 'accordion-js';
import 'accordion-js/dist/accordion.min.css';

const refs = {
  btnEl: document.querySelector('.hide-btn'),
  thumbEl: document.querySelector('.notes-thumb'),
  trigger: document.querySelector('.ac-trigger'),
  span: document.querySelector('span'),
};

const acc = new Accordion('.acccc');

acc.openAll();

let isHide = true;

refs.btnEl.addEventListener('click', () => {
  acc.toggle(0);

  if (isHide) {
    if (refs.span.textContent !== 'Show') refs.span.textContent = 'Show';
    isHide = false;
  } else {
    if (refs.span.textContent !== 'Hide') refs.span.textContent = 'Hide';
    isHide = true;
  }
});
