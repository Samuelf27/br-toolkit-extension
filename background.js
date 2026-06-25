import { isValidCPF, isValidCNPJ } from './generators.js';

// Cria o menu de contexto ao instalar
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'validar-doc',
    title: 'Validar CPF/CNPJ: "%s"',
    contexts: ['selection'],
  });
});

// Valida a seleção e mostra o resultado no badge do ícone
chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== 'validar-doc' || !info.selectionText) return;
  const digits = info.selectionText.replace(/\D/g, '');
  const valid = digits.length === 14 ? isValidCNPJ(info.selectionText) : isValidCPF(info.selectionText);

  chrome.action.setBadgeText({ text: valid ? '✓' : '✗' });
  chrome.action.setBadgeBackgroundColor({ color: valid ? '#34d399' : '#f87171' });
  setTimeout(() => chrome.action.setBadgeText({ text: '' }), 3000);
});
