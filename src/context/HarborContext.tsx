"use client";
/* eslint-disable no-empty, react-hooks/set-state-in-effect */
import { createContext, useContext, useEffect, useReducer, useState } from "react";
import type { Item } from "../data/catalog";
type CartLine = {
    item: Item;
    qty: number;
};
type State = {
    cart: CartLine[];
    wish: Item[];
    promo: boolean;
};
type Action = {
    type: "ADD" | "REMOVE" | "INC" | "DEC" | "WISH" | "PROMO" | "CLEAR";
    item?: Item;
    id?: string;
};
const initial: State = { cart: [], wish: [], promo: false };
function reducer(s: State, a: Action): State { switch (a.type) {
    case "ADD": {
        if (!a.item || a.item.stock === false)
            return s;
        const hit = s.cart.find(x => x.item.id === a.item!.id);
        return { ...s, cart: hit ? s.cart.map(x => x.item.id === a.item!.id ? { ...x, qty: Math.min(99, x.qty + 1) } : x) : [...s.cart, { item: a.item, qty: 1 }] };
    }
    case "REMOVE": return { ...s, cart: s.cart.filter(x => x.item.id !== a.id) };
    case "INC": return { ...s, cart: s.cart.map(x => x.item.id === a.id ? { ...x, qty: Math.min(99, x.qty + 1) } : x) };
    case "DEC": return { ...s, cart: s.cart.flatMap(x => x.item.id === a.id ? (x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []) : [x]) };
    case "WISH": return a.item ? { ...s, wish: s.wish.some(x => x.id === a.item!.id) ? s.wish.filter(x => x.id !== a.item!.id) : [...s.wish, a.item] } : s;
    case "PROMO": return { ...s, promo: true };
    case "CLEAR": return { ...s, cart: [], promo: false };
    default: return s;
} }
const C = createContext<{
    state: State;
    dispatch: React.Dispatch<Action>;
    ready: boolean;
}>({ state: initial, dispatch: () => { }, ready: false });
export function HarborProvider({ children }: {
    children: React.ReactNode;
}) { const [state, dispatch] = useReducer(reducer, initial); const [ready, setReady] = useState(false); useEffect(() => { try {
    const raw = localStorage.getItem("gameharbor-state");
    if (raw) {
        const p = JSON.parse(raw) as State;
        if (Array.isArray(p.cart) && Array.isArray(p.wish)) {
            p.cart.forEach(x => dispatch({ type: "ADD", item: x.item }));
            p.wish.forEach(x => dispatch({ type: "WISH", item: x }));
        }
    }
}
catch { } setReady(true); }, []); useEffect(() => { if (ready)
    localStorage.setItem("gameharbor-state", JSON.stringify(state)); }, [state, ready]); return <C.Provider value={{ state, dispatch, ready }}>{children}</C.Provider>; }
export const useHarbor = () => useContext(C);
