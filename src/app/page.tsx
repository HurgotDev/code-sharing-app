"use client";

import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {useRouter} from "next/navigation";

import {Button} from "@/shared/components/ui/button";

const Editor = dynamic(() => import("@/shared/components/editor"), {ssr: false});

const defaultCode = `<html>
  <head>
    <title>HTML Sample</title>
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <style type="text/css">
      h1 {
        color: #CCA3A3;
      }
    </style>
    <script type="text/javascript">
      alert("I am a sample... visit devChallengs.io for more projects");
    </script>
  </head>
  <body>
    <h1>Heading No.1</h1>
    <input disabled type="button" value="Click me" />
  </body>
</html>`;

export default function Home() {
  const [code, setCode] = React.useState(defaultCode);
  const [config, setConfig] = React.useState({language: "html", theme: "light"});

  const router = useRouter();

  const handleShare = async () => {
    if (!code) return;

    if (!navigator.onLine) return;

    const response = await fetch("/api/share", {
      method: "POST",
      body: JSON.stringify({code, ...config}),
    });

    const data = (await response.json()) as {success: boolean; sharedId: string};

    if (!data.success) return;

    router.push(`/shared/${data.sharedId}`);
  };

  return (
    <div className="space-y-4">
      <div className="relative h-[600px]">
        <Editor
          defaultLanguage="html"
          defaultValue={code}
          onChange={setCode}
          onConfigChange={setConfig}
        />
        <div className="absolute bottom-4 right-10 z-10 flex items-center">
          <Button
            className="flex items-center gap-2"
            onClick={() => {
              handleShare();
            }}
          >
            <Image alt="share" height={20} src="/assets/svg/Share.svg" width={20} />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}
