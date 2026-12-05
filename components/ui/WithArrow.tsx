import { ArrowRightIcon } from "@/components/icons/ui";

/** Link/button label followed by the brand arrow: "Explore Projects →". */
export default function WithArrow({ children }: { children: string }) {
  return (
    <>
      {`${children} `}
      <ArrowRightIcon />
    </>
  );
}
