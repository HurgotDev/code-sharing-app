"use client";
import Image from "next/image";

import {Button} from "@/shared/components/ui/button";

export default function ClipboardLink({
  link,
  label,
}: Readonly<{
  link: string;
  label?: string;
}>) {
  return (
    <Button className="flex items-center gap-2" variant="link">
      <Image alt="copy" height={20} src="/assets/svg/link.svg" width={20} />
      {label ?? link}
    </Button>
  );
}
