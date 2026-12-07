import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

function routerBasepath(): string | undefined {
  const raw = import.meta.env.BASE_URL ?? "/";
  if (raw === "/") return undefined;
  const trimmed = raw.replace(/\/$/, "");
  return trimmed || undefined;
}

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: routerBasepath(),
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
  });
}
