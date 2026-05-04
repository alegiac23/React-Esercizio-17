# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

Crea un CounterReducer, insieme ai suoi action types e action creators, per tenere traccia di un contatore che può essere incrementato, decrementato e resettato.

Crea uno store che usa CounterReducer come root reducer, e dispatcha un'azione INCREMENT allo store. Verifica che lo stato venga aggiornato come previsto.

Crea un TodosReducer che gestisce una lista di todos (oggetti con una proprietà id, title e completed), consentendo azioni di aggiunta, rimozione e modifica.

Modifica lo store in modo che utilizzi un root reducer che combina sia il reducer del contatore che quello dei todos. Dispatcha azioni per entrambi, il contatore e i todos.

Iscriviti allo store e verifica che ogni aggiornamento dello stato attivi il callback di iscrizione.
Usa Redux Toolkit per riscrivere lo stato del contatore e sostituirlo all'interno dello store.
Usa Redux Toolkit per riscrivere lo stato dei todos e sostituirlo all'interno dello store.
Crea un LoggingMiddleware che registra le azioni dispatchate allo store.
Crea un DelayMiddleware che ritarda le azioni dispatchate allo store.
Crea, utilizzando Redux Toolkit, uno stato UsersState che gestisce una lista di utenti (oggetti con una proprietà id, name e login), consentendo azioni di aggiunta e rimozione. Aggiungi il suo reducer allo store.

Crea un thunk fetchUser che recupera un utente dall'API GitHub e lo aggiunge allo store dispatchando un'azione al UsersReducer.
Crea un componente ReduxCounter che utilizza l'hook useSelector per ottenere il valore attuale del contatore, e l'hook useDispatch per dispatchare azioni allo store.

Crea un componente ReduxGithubUsers che consente di inserire il nome di un utente e recuperarlo dall'API GitHub utilizzando il thunk fetchUser, mostrando tutti gli utenti recuperati in una lista.

Aggiungi uno stato loading e errors allo store e usali per tenere traccia dello stato di caricamento e degli errori all'interno del thunk fetchUser.
