"use client";

// Global React state (useContext + useReducer) for navigation, privacy, and mock data.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  accountData,
  agendaEvents,
  calendarEvents,
  clients,
  dashboardMetrics,
  initialChatMessages,
  products,
  quickContact,
  suppliers,
  todos,
} from "@/data/mockData";
import type { AppAction, AppState } from "@/types";

const initialState: AppState = {
  activeSection: "dashboard",
  privacyMode: false,
  aiSpotlightOpen: false,
  clients,
  calendarEvents,
  todos,
  products,
  suppliers,
  dashboardMetrics,
  agendaEvents,
  account: accountData,
  chatMessages: initialChatMessages,
  quickContact,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_SECTION":
      return { ...state, activeSection: action.payload };

    case "TOGGLE_PRIVACY":
      return { ...state, privacyMode: !state.privacyMode };

    case "SET_PRIVACY":
      return { ...state, privacyMode: action.payload };

    case "TOGGLE_AI_SPOTLIGHT":
      return {
        ...state,
        aiSpotlightOpen:
          action.payload !== undefined ? action.payload : !state.aiSpotlightOpen,
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "ADD_CHAT_MESSAGE":
      return {
        ...state,
        chatMessages: [...state.chatMessages, action.payload],
      };

    case "SET_CHAT_MESSAGES":
      return { ...state, chatMessages: action.payload };

    case "UPDATE_PROFILE":
      return {
        ...state,
        account: { ...state.account, perfil: action.payload },
      };

    case "UPDATE_BILLING":
      return {
        ...state,
        account: { ...state.account, facturacion: action.payload },
      };

    case "UPDATE_AFFILIATES":
      return {
        ...state,
        account: { ...state.account, afiliados: action.payload },
      };

    case "ADD_CLIENT":
      return { ...state, clients: [...state.clients, action.payload] };

    case "DELETE_CLIENT":
      return { ...state, clients: state.clients.filter((c) => c.id !== action.payload) };

    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] };

    case "DELETE_PRODUCT":
      return { ...state, products: state.products.filter((p) => p.id !== action.payload) };

    case "ADD_CALENDAR_EVENT":
      return { ...state, calendarEvents: [...state.calendarEvents, action.payload] };

    case "DELETE_CALENDAR_EVENT":
      return { ...state, calendarEvents: state.calendarEvents.filter((e) => e.id !== action.payload) };  

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  setSection: (section: AppState["activeSection"]) => void;
  togglePrivacy: () => void;
  toggleAiSpotlight: (open?: boolean) => void;
  toggleTodo: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setSection = useCallback(
    (section: AppState["activeSection"]) => {
      dispatch({ type: "SET_SECTION", payload: section });
    },
    [],
  );

  const togglePrivacy = useCallback(() => {
    dispatch({ type: "TOGGLE_PRIVACY" });
  }, []);

  const toggleAiSpotlight = useCallback((open?: boolean) => {
    dispatch({ type: "TOGGLE_AI_SPOTLIGHT", payload: open });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        dispatch({ type: "TOGGLE_AI_SPOTLIGHT" });
      }
      if (event.key === "Escape") {
        dispatch({ type: "TOGGLE_AI_SPOTLIGHT", payload: false });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo(
    () => ({
      state,
      dispatch,
      setSection,
      togglePrivacy,
      toggleAiSpotlight,
      toggleTodo,
    }),
    [state, setSection, togglePrivacy, toggleAiSpotlight, toggleTodo],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
