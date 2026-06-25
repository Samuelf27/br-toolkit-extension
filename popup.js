import {
  generateCPF, generateCNPJ, generatePIS, generateCEP, generatePhone, generatePerson,
} from './generators.js';

const output = document.getElementById('output');
const copiedEl = document.getElementById('copied');
let lastText = '';

const GENS = {
  cpf: () => generateCPF(),
  cnpj: () => generateCNPJ(),
  pis: () => generatePIS(),
  cep: () => generateCEP(),
  phone: () => generatePhone(),
  person: () => {
    const p = generatePerson();
    return `${p.nome}\n${p.cpf}\n${p.email}\n${p.telefone}`;
  },
};

function copy(text) {
  navigator.clipboard.writeText(text).then(() => {
    copiedEl.classList.add('show');
    setTimeout(() => copiedEl.classList.remove('show'), 1200);
  });
}

document.querySelectorAll('.gen').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = GENS[btn.dataset.type]();
    lastText = val;
    output.textContent = val;
    copy(val); // gera e já copia
  });
});

// clicar no resultado copia de novo
output.addEventListener('click', () => { if (lastText) copy(lastText); });
