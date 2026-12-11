"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Catalog } from "@/lib/live-catalog";
import { type Product } from "@/lib/catalog";
import type { ReactNode } from "react";
import { isLine, type CartLine } from "@/lib/catalog";

type Store = {
  catalog: Catalog;
  byId: Map<string, Product>;
  lines: CartLine[];
  ready: boolean;
  drawer: "bag" | "menu" | "search" | null;
  open: (value: Store["drawer"]) => void;
  add: (id: string, qty?: number, gift?: boolean, show?: boolean) => void;
  quantity: (id: string, gift: boolean, qty: number) => void;
  clear: () => void;
};
const Context = createContext<Store | null>(null);
export const useShop = () => useContext(Context)!;
const storageKey = "kalakriti.bag.v1";
function readBag() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed.filter(isLine) : [];
  } catch {
    return [];
  }
}
export function ShopProvider({
  children,
  catalog,
}: {
  children: ReactNode;
  catalog: Catalog;
}) {
  const byId = new Map(catalog.products.map((p) => [p.id, p]));
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawer, open] = useState<Store["drawer"]>(null);
  useEffect(() => {
    setLines(readBag());
    setReady(true);
    const sync = (e: StorageEvent) => {
      if (e.key === storageKey) setLines(readBag());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function change(next: CartLine[]) {
    setLines(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  }
  function add(id: string, qty = 1, gift = false, show = true) {
    const current = readBag(),
      index = current.findIndex((l) => l.id === id && l.gift === gift);
    if (index < 0) current.push({ id, qty, gift });
    else current[index].qty = Math.min(20, current[index].qty + qty);
    change(current);
    if (show) open("bag");
  }
  function quantity(id: string, gift: boolean, qty: number) {
    const next = readBag()
      .map((l) =>
        l.id === id && l.gift === gift ? { ...l, qty: Math.min(20, qty) } : l,
      )
      .filter((l) => l.qty > 0);
    change(next);
  }
  return (
    <Context.Provider
      value={{
        catalog,
        byId,
        lines: lines.filter((l) => byId.has(l.id)),
        ready,
        drawer,
        open,
        add,
        quantity,
        clear: () => change([]),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function Overlay({
  children,
  label,
  onClose,
  className = "",
}: {
  children: ReactNode;
  label: string;
  onClose: () => void;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!,
      last = document.activeElement as HTMLElement | null;
    d.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      d.close();
      last?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={"overlay " + className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) {
          const b = dialog.current.getBoundingClientRect();
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            onClose();
        }
      }}
    >
      {children}
    </dialog>
  );
}
export async function post<T = { ok: boolean }>(
  action: string,
  body: unknown,
): Promise<T> {
  const response = await fetch("/api/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("The store is temporarily unavailable. Please try again.");
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Please try again.");
  return data;
}
