// Central TypeScript interfaces and type unions for PyME Flow IA.

/** Navigation sections available in the sidebar */
export type AppSection =
  | "dashboard"
  | "calendar"
  | "clients"
  | "inventory"
  | "ai-help"
  | "account";

/** Client payment status for CRM table pills */
export type PaymentStatus = "al-dia" | "pendiente";

/** CRM client record */
export interface Client {
  id: string;
  nombre: string;
  telefono: string;
  gmail: string;
  ultimaCita: string;
  estadoPago: PaymentStatus;
  montoPendiente?: number;
}

/** Calendar event category — drives pastel pill colors */
export type CalendarEventType = "confirmed" | "pending" | "invoice-due";

/** Monthly calendar event */
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  type: CalendarEventType;
}

/** Dashboard agenda item type — drives left-border accent color */
export type AgendaEventType = "cita" | "entrega" | "factura" | "llamada";

/** Today's agenda entry shown on the dashboard */
export interface AgendaEvent {
  id: string;
  time: string;
  title: string;
  subtitle?: string;
  type: AgendaEventType;
  paymentPending?: boolean;
}

/** Pending task with completion state */
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

/** Inventory product row */
export interface Product {
  id: string;
  nombre: string;
  sku: string;
  categoria: string;
  stock: number;
  minStock: number;
  precioUnitario: number;
  proveedorId: string;
}

/** Supplier contact for the inventory module */
export interface Supplier {
  id: string;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  categoria: string;
}

/** Dashboard headline metrics */
export interface DashboardMetrics {
  ingresosMes: number;
  ingresosVariacion: number;
  citasSemana: number;
}

/** Autónomo profile fields */
export interface UserProfile {
  nombre: string;
  email: string;
  telefono: string;
}

/** Billing / invoicing details */
export interface BillingData {
  nombreEmpresa: string;
  cifNif: string;
  direccion: string;
}

/** Affiliate program progress */
export interface AffiliateProgram {
  mesesGratis: number;
  mesesMaximos: number;
  clientesReferidos: number;
}

/** Combined account settings */
export interface AccountData {
  perfil: UserProfile;
  facturacion: BillingData;
  afiliados: AffiliateProgram;
}

/** AI chat message role */
export type ChatRole = "user" | "assistant";

/** Single message in the AI spotlight chat */
export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
}

/** Quick-contact info for dashboard action buttons */
export interface QuickContact {
  email: string;
  telefono: string;
}

/** Sortable column keys for the clients table */
export type ClientSortField =
  | "nombre"
  | "telefono"
  | "gmail"
  | "ultimaCita"
  | "estadoPago";

export type SortDirection = "asc" | "desc";

/** Active sort state for the clients table */
export interface ClientSort {
  field: ClientSortField;
  direction: SortDirection;
}

/** Inventory sub-tab within the inventory module */
export type InventoryTab = "stock" | "proveedores";

/** Global application state managed by AppContext */
export interface AppState {
  activeSection: AppSection;
  privacyMode: boolean;
  aiSpotlightOpen: boolean;
  clients: Client[];
  calendarEvents: CalendarEvent[];
  todos: Todo[];
  products: Product[];
  suppliers: Supplier[];
  dashboardMetrics: DashboardMetrics;
  agendaEvents: AgendaEvent[];
  account: AccountData;
  chatMessages: ChatMessage[];
  quickContact: QuickContact;
}

/** Reducer actions for AppContext */
export type AppAction =
  | { type: "SET_SECTION"; payload: AppSection }
  | { type: "TOGGLE_PRIVACY" }
  | { type: "SET_PRIVACY"; payload: boolean }
  | { type: "TOGGLE_AI_SPOTLIGHT"; payload?: boolean }
  | { type: "TOGGLE_TODO"; payload: string }
  | { type: "ADD_CHAT_MESSAGE"; payload: ChatMessage }
  | { type: "SET_CHAT_MESSAGES"; payload: ChatMessage[] }
  | { type: "UPDATE_PROFILE"; payload: UserProfile }
  | { type: "UPDATE_BILLING"; payload: BillingData }
  | { type: "UPDATE_AFFILIATES"; payload: AffiliateProgram }
  | { type: "ADD_CLIENT"; payload: Client }
  | { type: "DELETE_CLIENT"; payload: string }
  | { type: "ADD_CLIENT"; payload: Client }
  | { type: "DELETE_CLIENT"; payload: string }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "ADD_CALENDAR_EVENT"; payload: CalendarEvent }
  | { type: "DELETE_CALENDAR_EVENT"; payload: string };
  