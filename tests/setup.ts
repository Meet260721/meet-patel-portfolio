import { createElement, type ImgHTMLAttributes } from "react";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Unmount rendered components between tests.
afterEach(() => cleanup());

// next/image needs Next's build-time config; a plain <img> is enough here.
vi.mock("next/image", () => ({
  default: ({ src, alt, width, height }: ImgHTMLAttributes<HTMLImageElement>) =>
    createElement("img", { src, alt, width, height }),
}));

// jsdom doesn't implement scrolling.
if (typeof Element !== "undefined") Element.prototype.scrollTo = () => {};
