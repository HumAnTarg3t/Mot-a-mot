/** A page where one can check what the app says. */
export interface Source {
  /** What the page is about, e.g. "Conjugation of prendre". */
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
}
