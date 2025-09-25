# Calculadora de Salario (Sin API como solucion a usar api pagas)

Versión que no usa ningún servicio externo. Todas las tasas están hardcodeadas en el servidor.

## Requisitos
- Node.js (v16+ recomendado)
- npm
- Visual Studio Code (opcional)

## Archivos incluidos
- package.json
- server.js
- tailwind.config.js
- postcss.config.js
- src/input.css
- public/index.html
- public/script.js
- public/output.css (se genera al compilar Tailwind)
- .gitignore
- README.md

## Instalación y ejecución
1. Abre la carpeta del proyecto `salary-calculator-noapi` en VS Code.
2. Abre una terminal integrada.
3. Instala dependencias:
   ```bash
   npm install
   ```
4. Compila el CSS de Tailwind:
   ```bash
   npm run build:css
   ```
   Esto generará `public/output.css`.
5. Inicia el servidor:
   ```bash
   npm start
   ```
6. Abre `http://localhost:3000` en tu navegador.

La app funcionará sin necesidad de claves ni APIs externas.
