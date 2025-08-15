"use client";

import React from "react";
import * as monaco from "monaco-editor";

import {Select} from "@/shared/components/ui/select";

export const languageOptions = [
  {
    label: "JavaScript",
    value: "javascript",
  },
  {
    label: "TypeScript",
    value: "typescript",
  },
  {
    label: "Python",
    value: "python",
  },
  {
    label: "HTML",
    value: "html",
  },
  {
    label: "CSS",
    value: "css",
  },
  {
    label: "JSON",
    value: "json",
  },
];

export const themeOptions = [
  {
    label: "Dark",
    value: "vs-dark",
  },
  {
    label: "Light",
    value: "light",
  },
];

export type LanguageOption = (typeof languageOptions)[number]["value"];

export type ThemeOption = (typeof themeOptions)[number]["value"];

interface EditorProps {
  defaultValue?: string;
  defaultLanguage?: LanguageOption;
  defaultTheme?: ThemeOption;
  onChange?: (value: string) => void;
  onConfigChange?: (config: {language: LanguageOption; theme: ThemeOption}) => void;
}

self.MonacoEnvironment = {
  getWorkerUrl: function (_moduleId: string, label: string) {
    if (label === "json") {
      return "./json.worker.bundle.js";
    }
    if (["css", "scss", "less"].includes(label)) {
      return "./css.worker.bundle.js";
    }

    if (["html", "handlebars", "razor"].includes(label)) {
      return "./html.worker.bundle.js";
    }

    if (["typescript", "javascript"].includes(label)) {
      return "./ts.worker.bundle.js";
    }

    return "./editor.worker.bundle.js";
  },
};

export default function Editor({
  defaultValue = "// Write your code here",
  defaultLanguage = "javascript",
  defaultTheme = "light",
  onChange,
  onConfigChange,
}: EditorProps) {
  const [language, setLanguage] = React.useState<LanguageOption>(defaultLanguage);
  const [theme, setTheme] = React.useState<ThemeOption>(defaultTheme);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const editorRef = React.useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  React.useEffect(() => {
    if (!containerRef.current) return;

    editorRef.current = monaco.editor.create(containerRef.current, {
      theme,
      language,
      value: defaultValue,
      minimap: {enabled: true},
      fontSize: 16,
      lineNumbers: "on",
      roundedSelection: true,
      scrollBeyondLastLine: false,
      automaticLayout: true,
    });

    editorRef.current.onDidChangeModelContent(() => {
      onChange?.(editorRef.current?.getValue() ?? "");
    });

    return () => {
      editorRef.current?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (!editorRef.current) return;

    monaco.editor.setTheme(theme);
    editorRef.current.updateOptions({theme});
  }, [theme]);

  React.useEffect(() => {
    if (!editorRef.current) return;

    const model = editorRef.current.getModel();

    if (model) {
      monaco.editor.setModelLanguage(model, language);
    }
  }, [language]);

  return (
    <div className="relative size-full overflow-hidden rounded-xl border">
      <div ref={containerRef} className="size-full" />
      <div className="absolute bottom-4 left-4 flex gap-4">
        <Select
          options={languageOptions}
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            onConfigChange?.({language: e.target.value, theme});
          }}
        />
        <Select
          options={themeOptions}
          value={theme}
          onChange={(e) => {
            setTheme(e.target.value);
            onConfigChange?.({language, theme: e.target.value});
          }}
        />
      </div>
    </div>
  );
}
