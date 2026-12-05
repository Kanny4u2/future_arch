import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => cleanup());

/**
 * jsdom has no IntersectionObserver. This fake records every observer so tests can
 * call `intersect(element)` to simulate an element scrolling into view.
 */
type Observer = { cb: IntersectionObserverCallback; els: Set<Element> };
const observers: Observer[] = [];

class FakeIntersectionObserver {
  private o: Observer;
  constructor(cb: IntersectionObserverCallback) {
    this.o = { cb, els: new Set() };
    observers.push(this.o);
  }
  observe(el: Element) {
    this.o.els.add(el);
  }
  unobserve(el: Element) {
    this.o.els.delete(el);
  }
  disconnect() {
    this.o.els.clear();
  }
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);

export function intersect(el: Element) {
  for (const o of observers) {
    if (!o.els.has(el)) continue;
    const entry = { isIntersecting: true, target: el } as IntersectionObserverEntry;
    o.cb([entry], o as unknown as IntersectionObserver);
  }
}

afterEach(() => {
  observers.length = 0;
});

// jsdom has no matchMedia
vi.stubGlobal(
  "matchMedia",
  (query: string) =>
    ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
);
