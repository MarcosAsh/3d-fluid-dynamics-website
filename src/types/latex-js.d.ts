declare module 'latex.js' {
  export class HtmlGenerator {
    constructor(options?: { hyphenate?: boolean });
    domFragment(): DocumentFragment;
    stylesheet(): string;
    htmlDocument(): Document;
  }

  export function parse(input: string, options: { generator: HtmlGenerator }): {
    htmlDocument(): Document;
  };
}
