import { createRoot } from "react-dom/client"
import "./index.css"
import { App } from "./app/App.tsx"
import { Provider } from "react-redux"
import { store } from "./app/store.ts"
import { BrowserRouter } from "react-router"

const baseUrl = import.meta.env.BASE_URL

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={baseUrl}>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>,
)
