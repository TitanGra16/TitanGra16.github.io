import { defineConfig } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import App from "./src/App";

export default defineConfig({
  plugins: [
    {
      name: "portfolio-static-html",
      transformIndexHtml: {
        order: "pre",
        handler(template, context) {
          const lang = context.path.startsWith("/en/") ? "en" : "it";
          return template.replace("<!--portfolio-->", () =>
            renderToStaticMarkup(createElement(App, { lang })),
          );
        },
      },
    },
  ],
  build: { rollupOptions: { input: ["index.html", "en/index.html"] } },
});
