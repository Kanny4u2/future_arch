import { Fragment, type ReactNode } from "react";

export function spaced<T>(items: T[], render: (item: T, index: number) => ReactNode, key: (item: T) => string) {
  return items.map((item, i) => (
    <Fragment key={key(item)}>
      {i > 0 && " "}
      {render(item, i)}
    </Fragment>
  ));
}
