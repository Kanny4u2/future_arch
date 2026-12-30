import { ArrowRightIcon } from "@/components/icons/ui";

export default function WithArrow({ children }: { children: string }) {
  return (
    <>
      {`${children} `}
      <ArrowRightIcon />
    </>
  );
}
