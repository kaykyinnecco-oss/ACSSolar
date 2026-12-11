import js from '@eslint/js';
import globals from 'globals';
export default [{ignores:['dist/**','node_modules/**','public/vendor/**']},js.configs.recommended,{files:['**/*.{js,mjs}'],languageOptions:{globals:{...globals.node,...globals.browser}}}];

