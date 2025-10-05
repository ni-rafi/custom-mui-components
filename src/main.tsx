import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

import { AppProviders } from "@/core/AppProviders";
import { initCore, initDeferred } from "@/core/bootstrap";

const { router } = initCore();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders router={router} />
  </StrictMode>,
);

initDeferred();
