// src/index.ts
import { render as _render } from './render/render.js';
import Greeting, { type GreetingProps } from './containers/Greeting/index.js';



export function initialize() {
  console.log('[greeting-dropin] initialized');
}

export async function render(
  element: HTMLElement,
  props: GreetingProps = {}
): Promise<void> {
  await _render.render(Greeting, props)(element);
}

export { Greeting };
export type { GreetingProps };