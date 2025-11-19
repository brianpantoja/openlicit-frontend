"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CopyButtonProps {
  textToCopy: string;
}

export function CopyButton({ textToCopy }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // vuelve al icono original después de 2s
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 border font-medium px-4 py-1.5 rounded-full transition-all duration-300 ease-in-out shadow-sm text-sm
    ${
      copied
        ? "border-teal-500 bg-teal-500 text-white"
        : "border-teal-400 text-teal-700 hover:bg-teal-600 hover:text-white hover:scale-105 active:scale-95"
    }`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4" />
          Copiado
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          Copiar link
        </>
      )}
    </button>
  );
}
