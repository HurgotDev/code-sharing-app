"use client";

import dynamic from "next/dynamic";

import {type SharedRow} from "@/db/models/shared/shared.schema";

const Editor = dynamic(() => import("@/shared/components/editor"), {ssr: false});

export default function EditorClient({shared}: {shared: SharedRow}) {
	return (
		<Editor
			defaultLanguage={shared.language}
			defaultTheme={shared.theme}
			defaultValue={shared.code}
		/>
	);
}
