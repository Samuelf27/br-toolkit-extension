<h1 align="center">🧩 BR Toolkit — Extensão de Chrome</h1>

<p align="center">
Extensão (Manifest V3) que gera e valida documentos brasileiros direto no navegador — CPF, CNPJ, PIS, CEP e telefone.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome%20Extension-4285F4?style=flat&logo=googlechrome&logoColor=white"/>
  <img src="https://img.shields.io/badge/Manifest-V3-34A853?style=flat"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/dependencies-0-blue?style=flat"/>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat"/>
</p>

---

## 📌 Sobre

Ferramenta de produtividade para quem desenvolve ou testa sistemas brasileiros: gere dados válidos com um clique (já copiados para a área de transferência) e valide qualquer CPF/CNPJ selecionado em uma página com o botão direito.

## ✨ Funcionalidades

- 🎲 **Geração com 1 clique** de CPF, CNPJ, PIS, CEP, telefone e até uma **pessoa fake** completa
- 📋 **Copia automaticamente** o valor gerado (Clipboard API)
- 🖱️ **Menu de contexto**: selecione um CPF/CNPJ em qualquer site → botão direito → *Validar* → o resultado (✓/✗) aparece no badge do ícone
- ⚙️ **Manifest V3** com *service worker* — sem dependências externas
- 🔒 Roda 100% local; nenhum dado é enviado a servidores

## 🛠️ Tecnologias

JavaScript (ES Modules) · Chrome Extensions API (Manifest V3, Context Menus, Action Badge, Clipboard)

## 🚀 Como instalar (modo desenvolvedor)

1. Baixe/clone este repositório
2. Acesse `chrome://extensions` no Chrome
3. Ative o **Modo do desenvolvedor** (canto superior direito)
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto
5. Fixe a extensão e comece a usar 🎉

## 🗂️ Estrutura

```
manifest.json   # configuração (MV3)
popup.html/css/js  # interface do popup
background.js   # service worker (menu de contexto + validação)
generators.js   # geração/validação dos documentos
icons/          # ícone da extensão
```

## 📄 Licença

[MIT](LICENSE) © Samuel Ferreira

---

<p align="center">
  <a href="https://github.com/Samuelf27">GitHub</a> · <a href="https://www.linkedin.com/in/samuel-ferreira27/">LinkedIn</a>
</p>
