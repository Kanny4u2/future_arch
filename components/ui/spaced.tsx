import { Fragment, type ReactNode } from "react";

/**
 * Render inline items separated by a single space, like items written on separate lines in HTML.
 * The original CSS relies on that whitespace between inline-block links and chips.
 */
export function spaced<T>(items: T[], render: (item: T, index: number) => ReactNode, key: (item: T) => string) {
  return items.map((item, i) => (
    <Fragment key={key(item)}>
      {i > 0 && " "}
      {render(item, i)}
    </Fragment>
  ));
}
