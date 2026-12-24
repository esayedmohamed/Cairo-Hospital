import { useEffect, useReducer } from "react";
import { AppContext } from "./appContext";


const STORAGE_KEY = "appointments-v1";

const loadInitial = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

function reducer(state, action) {
  switch (action.type) {
    case "CREATE":
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          ...action.payload,
          status: "pending",
          createdAt: new Date().toISOString(),
        },
      ];
    case "CANCEL":
      return state.map((a) =>
        a.id === action.id ? { ...a, status: "cancelled" } : a
      );
    case "CONFIRM":
      return state.map((a) =>
        a.id === action.id ? { ...a, status: "confirmed" } : a
      );
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [appointments, dispatch] = useReducer(reducer, [], loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  return (
    <AppContext.Provider value={{ appointments, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}