"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { LuSearch } from "react-icons/lu";
import { escapeRegExp, navigateToFaqQuestion, searchFaq } from "./fq-search";
import { LABEL } from "./fq-ui";

function highlight(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="bg-[rgba(37,99,235,0.12)] font-semibold text-primary">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function FqSearchDropdown({
  query,
  onQueryChange,
  inputRef,
  entryCount,
  onOpenChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  entryCount?: number;
  onOpenChange?: (open: boolean) => void;
}) {
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [panelStyle, setPanelStyle] = useState({ top: 0, left: 0, width: 0 });

  const trimmed = query.trim();
  const hits = useMemo(() => searchFaq(query), [query]);
  const showPanel = open && trimmed.length > 0;

  const setDropdownOpen = useCallback(
    (next: boolean) => {
      setOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );

  const selectHit = useCallback(
    (questionId: string) => {
      navigateToFaqQuestion(questionId);
      onQueryChange("");
      setDropdownOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    },
    [inputRef, onQueryChange, setDropdownOpen],
  );

  useLayoutEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useLayoutEffect(() => {
    if (!showPanel) return;

    const updatePosition = () => {
      const anchor = rootRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      setPanelStyle({
        top: rect.bottom + 10,
        left: rect.left,
        width: rect.width,
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [showPanel, query]);

  useEffect(() => {
    setActiveIndex(hits.length ? 0 : -1);
  }, [hits]);

  useEffect(() => {
    if (!showPanel) return;

    const onPointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      const panel = panelRef.current;
      const target = event.target as Node;
      if (root?.contains(target)) return;
      if (panel?.contains(target)) return;
      setDropdownOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [showPanel, setDropdownOpen]);

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!showPanel && event.key !== "ArrowDown") return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) setDropdownOpen(true);
      if (!hits.length) return;
      setActiveIndex((i) => (i + 1) % hits.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!hits.length) return;
      setActiveIndex((i) => (i <= 0 ? hits.length - 1 : i - 1));
      return;
    }

    if (event.key === "Enter") {
      if (activeIndex >= 0 && hits[activeIndex]) {
        event.preventDefault();
        selectHit(hits[activeIndex].questionId);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setDropdownOpen(false);
      setActiveIndex(-1);
    }
  };

  const panel = showPanel ? (
    <div
      ref={panelRef}
      style={{ top: panelStyle.top, left: panelStyle.left, width: panelStyle.width }}
      className="fixed z-[200] rounded-[20px] border border-[rgba(10,15,76,0.1)] bg-white text-left shadow-[0_28px_72px_-28px_rgba(10,15,76,0.45)]"
    >
      <p className={`${LABEL} border-b border-[rgba(10,15,76,0.06)] px-5 py-3 text-[var(--color-text-muted)]`}>
        {hits.length ? `${hits.length} match${hits.length === 1 ? "" : "es"}` : "No matches"}
      </p>

      {hits.length ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="FAQ search results"
          className="m-0 max-h-[min(420px,52vh)] list-none overflow-y-auto overscroll-contain p-2"
        >
          {hits.map((hit, index) => {
            const active = index === activeIndex;
            return (
              <li key={hit.questionId} role="presentation">
                <button
                  id={`faq-hit-${hit.questionId}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectHit(hit.questionId)}
                  className={`flex w-full flex-col gap-1 rounded-[14px] px-4 py-3 text-left transition-colors ${
                    active ? "bg-[rgba(37,99,235,0.08)]" : "hover:bg-[rgba(37,99,235,0.05)]"
                  }`}
                >
                  <span className={`${LABEL} text-primary tabular-nums`}>
                    {hit.categoryNum} · {hit.categoryTitle}
                  </span>
                  <span className="font-[family-name:var(--font-gotham)] text-[15px] font-bold leading-[1.35] text-navy">
                    {highlight(hit.question, query)}
                  </span>
                  <span className="line-clamp-2 font-[family-name:var(--font-inter)] text-[13px] leading-[1.5] text-[var(--color-text-muted)]">
                    {highlight(hit.snippet, query)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="m-0 px-5 py-4 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
          Try a shorter term like &quot;level&quot;, &quot;price&quot;, or &quot;schedule&quot;.
        </p>
      )}
    </div>
  ) : null;

  return (
    <div ref={rootRef} className="relative w-full">
      <div className="flex h-[54px] items-center gap-3 rounded-full border border-[rgba(197,200,236,0.45)] bg-[rgba(10,15,76,0.35)] px-6 transition-colors focus-within:border-[#7da0ff] focus-within:ring-2 focus-within:ring-[rgba(37,99,235,0.55)]">
        <LuSearch aria-hidden className="size-4 shrink-0 text-[#9aa0d8]" strokeWidth={2} />
        <input
          ref={inputRef}
          id="faq-search"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          role="combobox"
          value={query}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showPanel}
          aria-controls={showPanel ? listboxId : undefined}
          aria-activedescendant={
            showPanel && activeIndex >= 0 && hits[activeIndex]
              ? `faq-hit-${hits[activeIndex].questionId}`
              : undefined
          }
          onChange={(event) => {
            onQueryChange(event.target.value);
            setDropdownOpen(true);
          }}
          onFocus={() => setDropdownOpen(true)}
          onKeyDown={onInputKeyDown}
          placeholder="Search: levels, prices, schedule"
          className="min-w-0 flex-1 bg-transparent font-[family-name:var(--font-inter)] text-[15px] text-[#f3f6ff] outline-none [caret-color:#2563eb] placeholder:text-[#9aa0d8]"
        />
        {entryCount != null ? (
          <span className={`${LABEL} hidden shrink-0 text-[#9aa0d8] tabular-nums min-[900px]:inline`}>
            {entryCount} entries
          </span>
        ) : null}
      </div>

      {portalTarget && panel ? createPortal(panel, portalTarget) : null}

      <p aria-live="polite" className="sr-only">
        {showPanel ? (hits.length ? `${hits.length} answers found` : "No answers found") : ""}
      </p>
    </div>
  );
}
