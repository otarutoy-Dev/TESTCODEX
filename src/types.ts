export type DeviceType = "ATM" | "ADM";
export type DeviceStatus = "Online" | "Warning" | "Offline" | "Maintenance" | "Critical";
export type Vendor = "NCR" | "Diebold Nixdorf" | "Hyosung" | "GRG Banking" | "OKI";
export interface Device { id: string; type: DeviceType; branch: string; province: string; vendor: Vendor; status: DeviceStatus; lastHeartbeatMinutes: number; cashLevel: number; healthScore: number; openIncidents: number; lat: number; lng: number; errorCode: string; slaBreach: boolean; serviceMode: boolean; }
export interface ToastMessage { id: string; title: string; description: string; tone: "critical" | "warning" | "info"; }