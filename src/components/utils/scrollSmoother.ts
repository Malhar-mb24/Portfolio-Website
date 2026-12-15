import { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | null = null;

export function setSmoother(instance: ScrollSmoother | null) {
  smootherInstance = instance;
}

export function getSmoother(): ScrollSmoother | null {
  return smootherInstance;
}
