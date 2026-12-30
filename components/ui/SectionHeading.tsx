import type { ReactNode } from "react";
import { cx } from "@/lib/classnames";
import { titleCase } from "@/lib/title-case";

type Props = {
  title: ReactNode;
  eyebrow?: ReactNode;
  kicker?: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "display" | "section" | "sub";
  descriptionSize?: "lead" | "body" | "small";
  align?: "left" | "center";
  tone?: "light" | "dark";
  reveal?: boolean;
  className?: string;
};

export default function SectionHeading({
  title,
  eyebrow,
  kicker,
  description,
  as: Tag = "h2",
  size = "section",
  descriptionSize = "lead",
  align = "left",
  tone = "light",
  reveal = true,
  className,
}: Props) {
  return (
    <div className={cx("heading-block", align === "center" && "is-center", tone === "dark" && "on-dark", className)}>
      {eyebrow && <p className={cx("eyebrow", reveal && "reveal")}>{eyebrow}</p>}
      <Tag className={cx(`heading-${size}`, reveal && "reveal d1")}>{titleCase(title)}</Tag>
      {kicker && <p className={cx("text-kicker", reveal && "reveal d2")}>{kicker}</p>}
      {description && <p className={cx(`text-${descriptionSize}`, reveal && "reveal d2")}>{description}</p>}
    </div>
  );
}
