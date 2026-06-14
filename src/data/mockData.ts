// Realistic Spanish mock data for all PyME Flow IA modules.

import type {
  AccountData,
  AgendaEvent,
  CalendarEvent,
  ChatMessage,
  Client,
  DashboardMetrics,
  Product,
  QuickContact,
  Supplier,
  Todo,
} from "@/types";

export const dashboardMetrics: DashboardMetrics = {
  ingresosMes: 8420,
  ingresosVariacion: 14.2,
  citasSemana: 7,
};

export const agendaEvents: AgendaEvent[] = [
  {
    id: "ag-1",
    time: "10:00",
    title: "Cita: Clínica Dental López",
    subtitle: "Cobro pendiente",
    type: "cita",
    paymentPending: true,
  },
  {
    id: "ag-2",
    time: "12:30",
    title: "Entrega Proveedor: Almacenes S.A.",
    type: "entrega",
  },
  {
    id: "ag-3",
    time: "16:00",
    title: "Llamada seguimiento: Reformas García",
    type: "llamada",
  },
  {
    id: "ag-4",
    time: "18:30",
    title: "Vencimiento factura: Suministros Ibérica",
    type: "factura",
  },
];

export const todos: Todo[] = [
  {
    id: "todo-1",
    text: "Llamar a proveedor de stock",
    completed: false,
  },
  {
    id: "todo-2",
    text: "Revisar factura pendiente de Juan Martínez",
    completed: false,
  },
  {
    id: "todo-3",
    text: "Enviar presupuesto a Clínica Dental López",
    completed: false,
  },
];

export const quickContact: QuickContact = {
  email: "soporte@tuempresa.es",
  telefono: "+34622112233",
};

export const clients: Client[] = [
  {
    id: "cli-1",
    nombre: "Clínica Dental López",
    telefono: "+34 912 345 678",
    gmail: "admin@clinicalopez.es",
    ultimaCita: "2026-06-06",
    estadoPago: "pendiente",
    montoPendiente: 350,
  },
  {
    id: "cli-2",
    nombre: "Reformas García S.L.",
    telefono: "+34 654 321 987",
    gmail: "contacto@reformasgarcia.com",
    ultimaCita: "2026-05-28",
    estadoPago: "al-dia",
  },
  {
    id: "cli-3",
    nombre: "Juan Martínez",
    telefono: "+34 611 223 344",
    gmail: "juan.martinez@gmail.com",
    ultimaCita: "2026-06-02",
    estadoPago: "pendiente",
    montoPendiente: 150,
  },
  {
    id: "cli-4",
    nombre: "Estudio Creativo Nube",
    telefono: "+34 933 445 566",
    gmail: "hola@estudionube.es",
    ultimaCita: "2026-05-15",
    estadoPago: "al-dia",
  },
  {
    id: "cli-5",
    nombre: "Panadería El Horno",
    telefono: "+34 918 776 543",
    gmail: "pedidos@elhorno.es",
    ultimaCita: "2026-06-04",
    estadoPago: "pendiente",
    montoPendiente: 89,
  },
  {
    id: "cli-6",
    nombre: "Asesoría Fiscal Prieto",
    telefono: "+34 915 667 788",
    gmail: "info@asesoriaprieto.es",
    ultimaCita: "2026-05-20",
    estadoPago: "al-dia",
  },
  {
    id: "cli-7",
    nombre: "Gimnasio Vital Sport",
    telefono: "+34 620 998 112",
    gmail: "gerencia@vitalsport.es",
    ultimaCita: "2026-06-01",
    estadoPago: "pendiente",
    montoPendiente: 420,
  },
  {
    id: "cli-8",
    nombre: "Floristería La Rosa",
    telefono: "+34 916 554 332",
    gmail: "ventas@larosaflores.es",
    ultimaCita: "2026-05-10",
    estadoPago: "al-dia",
  },
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Cita: Clínica Dental López",
    date: "2026-06-06",
    time: "10:00",
    type: "pending",
  },
  {
    id: "cal-2",
    title: "Entrega: Almacenes S.A.",
    date: "2026-06-06",
    time: "12:30",
    type: "confirmed",
  },
  {
    id: "cal-3",
    title: "Reunión: Reformas García",
    date: "2026-06-03",
    time: "09:00",
    type: "confirmed",
  },
  {
    id: "cal-4",
    title: "Vencimiento factura Suministros Ibérica",
    date: "2026-06-06",
    time: "18:30",
    type: "invoice-due",
  },
  {
    id: "cal-5",
    title: "Cita: Gimnasio Vital Sport",
    date: "2026-06-10",
    time: "11:00",
    type: "pending",
  },
  {
    id: "cal-6",
    title: "Instalación: Estudio Creativo Nube",
    date: "2026-06-12",
    time: "15:00",
    type: "confirmed",
  },
  {
    id: "cal-7",
    title: "Vencimiento: Proveedor Papelera Norte",
    date: "2026-06-14",
    type: "invoice-due",
  },
  {
    id: "cal-8",
    title: "Seguimiento: Panadería El Horno",
    date: "2026-06-16",
    time: "08:30",
    type: "pending",
  },
  {
    id: "cal-9",
    title: "Cita cobrada: Asesoría Fiscal Prieto",
    date: "2026-06-18",
    time: "10:30",
    type: "confirmed",
  },
  {
    id: "cal-10",
    title: "Entrega material: Floristería La Rosa",
    date: "2026-06-20",
    time: "13:00",
    type: "confirmed",
  },
  {
    id: "cal-11",
    title: "Vencimiento deuda: Juan Martínez",
    date: "2026-06-22",
    type: "invoice-due",
  },
  {
    id: "cal-12",
    title: "Cita pendiente: Reformas García",
    date: "2026-06-25",
    time: "17:00",
    type: "pending",
  },
];

export const suppliers: Supplier[] = [
  {
    id: "sup-1",
    nombre: "Almacenes S.A.",
    contacto: "María Fernández",
    telefono: "+34 917 112 233",
    email: "ventas@almacenessa.es",
    categoria: "Distribución general",
  },
  {
    id: "sup-2",
    nombre: "Suministros Ibérica",
    contacto: "Carlos Ruiz",
    telefono: "+34 954 887 654",
    email: "pedidos@suministrosiberica.com",
    categoria: "Material de oficina",
  },
  {
    id: "sup-3",
    nombre: "Papelera Norte",
    contacto: "Ana Belén Soto",
    telefono: "+34 981 445 990",
    email: "comercial@papeleranorte.es",
    categoria: "Papelería y embalaje",
  },
  {
    id: "sup-4",
    nombre: "TechParts Europa",
    contacto: "David Moreno",
    telefono: "+34 932 556 778",
    email: "b2b@techpartseuropa.es",
    categoria: "Componentes electrónicos",
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    nombre: "Tóner HP 85A",
    sku: "TON-HP85A",
    categoria: "Consumibles",
    stock: 24,
    minStock: 10,
    precioUnitario: 42.5,
    proveedorId: "sup-2",
  },
  {
    id: "prod-2",
    nombre: "Papel A4 80g (paquete 500)",
    sku: "PAP-A4-500",
    categoria: "Papelería",
    stock: 3,
    minStock: 15,
    precioUnitario: 4.95,
    proveedorId: "sup-3",
  },
  {
    id: "prod-3",
    nombre: "Cable HDMI 2m",
    sku: "CAB-HDMI-2M",
    categoria: "Electrónica",
    stock: 18,
    minStock: 8,
    precioUnitario: 9.99,
    proveedorId: "sup-4",
  },
  {
    id: "prod-4",
    nombre: "Carpeta archivador A4",
    sku: "CAR-ARCH-A4",
    categoria: "Papelería",
    stock: 45,
    minStock: 20,
    precioUnitario: 2.35,
    proveedorId: "sup-3",
  },
  {
    id: "prod-5",
    nombre: "USB-C Hub 7 puertos",
    sku: "HUB-USBC-7",
    categoria: "Electrónica",
    stock: 2,
    minStock: 5,
    precioUnitario: 34.9,
    proveedorId: "sup-4",
  },
  {
    id: "prod-6",
    nombre: "Bolígrafos BIC (caja 50)",
    sku: "BOL-BIC-50",
    categoria: "Papelería",
    stock: 12,
    minStock: 6,
    precioUnitario: 8.75,
    proveedorId: "sup-3",
  },
  {
    id: "prod-7",
    nombre: "Detergente multiusos 5L",
    sku: "DET-MULT-5L",
    categoria: "Limpieza",
    stock: 1,
    minStock: 4,
    precioUnitario: 11.2,
    proveedorId: "sup-1",
  },
  {
    id: "prod-8",
    nombre: "Mascarillas FFP2 (caja 20)",
    sku: "MAS-FFP2-20",
    categoria: "Protección",
    stock: 30,
    minStock: 10,
    precioUnitario: 14.5,
    proveedorId: "sup-1",
  },
  {
    id: "prod-9",
    nombre: "Etiquetas adhesivas A4",
    sku: "ETI-ADH-A4",
    categoria: "Papelería",
    stock: 7,
    minStock: 12,
    precioUnitario: 6.4,
    proveedorId: "sup-3",
  },
  {
    id: "prod-10",
    nombre: "Ratón inalámbrico Logitech",
    sku: "RAT-LOG-WL",
    categoria: "Electrónica",
    stock: 9,
    minStock: 5,
    precioUnitario: 22.99,
    proveedorId: "sup-4",
  },
  {
    id: "prod-11",
    nombre: "Grapas 26/6 (caja 5000)",
    sku: "GRA-26-6",
    categoria: "Papelería",
    stock: 10,
    minStock: 8,
    precioUnitario: 1.85,
    proveedorId: "sup-3",
  },
  {
    id: "prod-12",
    nombre: "Sobres C4 blancos (paquete 100)",
    sku: "SOB-C4-100",
    categoria: "Papelería",
    stock: 22,
    minStock: 10,
    precioUnitario: 7.6,
    proveedorId: "sup-2",
  },
  {
    id: "prod-13",
    nombre: "Teclado mecánico compacto",
    sku: "TEC-MEC-CMP",
    categoria: "Electrónica",
    stock: 6,
    minStock: 3,
    precioUnitario: 59.99,
    proveedorId: "sup-4",
  },
  {
    id: "prod-14",
    nombre: "Guantes nitrilo (caja 100)",
    sku: "GUA-NIT-100",
    categoria: "Protección",
    stock: 0,
    minStock: 5,
    precioUnitario: 9.45,
    proveedorId: "sup-1",
  },
  {
    id: "prod-15",
    nombre: "Fundas documentos A4 (paquete 100)",
    sku: "FUN-DOC-A4",
    categoria: "Papelería",
    stock: 35,
    minStock: 15,
    precioUnitario: 5.2,
    proveedorId: "sup-2",
  },
];

export const accountData: AccountData = {
  perfil: {
    nombre: "Juan Pérez García",
    email: "juan.perez@tuempresa.es",
    telefono: "+34 622 112 233",
  },
  facturacion: {
    nombreEmpresa: "Pérez Consultoría Digital S.L.",
    cifNif: "B12345678",
    direccion: "Calle Gran Vía 28, 4º B, 28013 Madrid",
  },
  afiliados: {
    mesesGratis: 2,
    mesesMaximos: 6,
    clientesReferidos: 4,
  },
};

export const initialChatMessages: ChatMessage[] = [
  {
    id: "msg-0",
    role: "assistant",
    content:
      "¡Hola Juan! Soy tu asistente de PyME Flow IA. Puedo ayudarte con clientes, facturas, inventario y más. ¿En qué te ayudo hoy?",
    timestamp: "2026-06-06T08:00:00.000Z",
  },
];

export const aiQuickSuggestions: string[] = [
  "¿Quién me debe dinero este mes?",
  "Redacta correo para proveedor",
  "Resumen de ventas",
];

export const aiSimulatedResponses: Record<string, string> = {
  "¿Quién me debe dinero este mes?":
    "Este mes tienes 4 clientes con pagos pendientes:\n\n• Clínica Dental López — 350€\n• Juan Martínez — 150€\n• Panadería El Horno — 89€\n• Gimnasio Vital Sport — 420€\n\nTotal pendiente: **1.009€**",
  "Redacta correo para proveedor":
    "Asunto: Solicitud de reabastecimiento urgente\n\nEstimado equipo de Almacenes S.A.,\n\nLes escribo para solicitar un pedido urgente de los siguientes productos con stock por debajo del mínimo: Detergente multiusos 5L, Guantes nitrilo y Papel A4.\n\n¿Podrían confirmarme disponibilidad y plazo de entrega?\n\nUn saludo,\nJuan Pérez García",
  "Resumen de ventas":
    "Resumen de junio 2026:\n\n• Ingresos estimados: **8.420€** (+14,2% vs mayo)\n• Citas esta semana: 7\n• Clientes activos: 8\n• Productos bajo stock mínimo: 5\n\nTu mejor cliente del mes: Reformas García S.L.",
};
