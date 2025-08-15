import React from "react";
import Image from "next/image";
import {notFound} from "next/navigation";

import {Button} from "@/shared/components/ui/button";
import ClipboardLink from "@/shared/components/clipboard-link";
import {findSharedBySharedId} from "@/db/models/shared/shared.model";
import {type SharedRow} from "@/db/models/shared/shared.schema";

import EditorClient from "./editor.client";

async function getShared(sharedId: string): Promise<SharedRow> {
  const shared = await findSharedBySharedId(sharedId);

  if (!shared) {
    notFound();
  }

  return shared;
}

export default async function Home({params}: {params: Promise<{sharedId: string}>}) {
  const {sharedId} = await params;
  const shared = await getShared(sharedId);

  return (
    <div className="space-y-4">
      <div className="relative h-[600px]">
        <EditorClient shared={shared} />
        <div className="absolute bottom-4 right-10 z-10 flex items-center gap-4">
          <ClipboardLink link="https://dev.sharecode.app" />
          <Button disabled className="flex items-center gap-2">
            <Image alt="share" height={20} src="/assets/svg/Share.svg" width={20} />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}
