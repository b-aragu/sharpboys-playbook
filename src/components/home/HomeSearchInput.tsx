"use client";

import { useEffect, useRef } from "react";

interface HomeSearchInputProps {
  placeholder?: string;
}

export default function HomeSearchInput({
  placeholder = "Search the playbook",
}: HomeSearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <search className="flex-1 basis-[240px] max-w-[380px]">
      <form
        action="/search"
        method="GET"
        className="flex items-center gap-3 border-b border-ink py-2.5 min-h-[44px]"
      >
        <label htmlFor="home-search-input" className="visually-hidden">
          Search the playbook
        </label>
        <input
          ref={inputRef}
          id="home-search-input"
          name="q"
          type="search"
          placeholder={placeholder}
          autoComplete="off"
          className="flex-1 min-w-0 border-0 bg-transparent font-sans font-normal text-[17px] text-ink placeholder:text-muted py-1 focus:outline-none"
        />
        <kbd
          aria-hidden="true"
          className="hidden sm:inline-block text-[13px] text-muted border border-line px-1.5 py-0.5 font-sans leading-none"
        >
          /
        </kbd>
        <button
          type="submit"
          aria-label="Run search"
          className="text-small font-medium text-ink hover:text-seal px-1.5 py-1 min-h-[32px] cursor-pointer bg-transparent border-0"
        >
          &rarr;
        </button>
      </form>
    </search>
  );
}
