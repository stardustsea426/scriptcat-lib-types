declare type EachCallback = (element: HTMLElement, isInserted: boolean) => void

declare type ModeType = 'css' | 'xpath' | 'jquery'

declare interface CreateReturnListType extends Record<string, HTMLElement> {
  [0]: HTMLElement
}

declare interface ElementGetter {
  currentSelector: ModeType
  create(domString: string): HTMLElement
  create(domString: string, parent: HTMLElement): HTMLElement
  create(domString: string, returnList: false): HTMLElement
  create(domString: string, returnList: true): CreateReturnListType
  create(domString: string, returnList: false, parent: HTMLElement): HTMLElement
  create(domString: string, returnList: true, parent: HTMLElement): CreateReturnListType
  each(selector: string, callback: EachCallback): void
  each(selector: string, parent: HTMLElement, callback: EachCallback): void
  get(selector: string): Promise<HTMLElement>
  get(selector: string, parent: HTMLElement): Promise<HTMLElement>
  get(selector: string, timeout: number): Promise<HTMLElement>
  get(selector: string, parent: HTMLElement, timeout: number): Promise<HTMLElement>
  get(selector: string[]): Promise<HTMLElement[]>
  get(selector: string[], parent: HTMLElement): Promise<HTMLElement[]>
  get(selector: string[], timeout: number): Promise<HTMLElement[]>
  get(selector: string[], parent: HTMLElement, timeout: number): Promise<HTMLElement[]>
  onTimeout(): void
  onTimeout(timeout: number, callback: () => void): void
  onTimeout(callback: () => void): void
  onTimeout(timeout: number, callback: (selector: string) => void): void
  onTimeout(callback: (selector: string) => void): void
  selector(): ModeType
  selector(selector: ModeType): ModeType
}

declare const elmGetter: ElementGetter;