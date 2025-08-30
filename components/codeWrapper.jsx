"use client";
import React, { useEffect, useRef, useState } from "react";
import { HiOutlineDuplicate } from "react-icons/hi";

import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";

hljs.registerLanguage("javascript", javascript);

export default function CodeWrapper({ code }) {

  const [clicked , setClicked] = useState(false)

  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      hljs.highlightElement(codeRef.current);
    }
  }, [code]);

  return (
    <div className="bg-[#282C34] w-full rounded-xl rounded-xl overflow-hidden relative">
      <pre>
        <code className="text-xs w-full overflow-x-scroll" ref={codeRef}>
          {code}
        </code>
      </pre>
      <button onClick={() => navigator.clipboard.writeText(code)} className="flex items-center gap-1 cursor-pointer text-xl absolute top-2 right-2 group">
        <HiOutlineDuplicate />
        <p className={`text-xs max-h-4 overflow-hidden w-0 group-focus:w-10 transition-all`}>Copied</p>  
      </button>
    </div>
  );
}