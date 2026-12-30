/** What is shown for a route, apart from the places. */
export interface Page {
  readonly page: HTMLElement;
  readonly title: string;
  /** Runs once the page is in the document and has a size. */
  readonly onMounted?: () => void;
}
