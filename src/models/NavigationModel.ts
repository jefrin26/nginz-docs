export interface NavigationItem {
  id: string;
  label: string;
}

export const navigationItems: NavigationItem[] = [
  { id: "introduction", label: "Introduction" },
  { id: "prerequisites", label: "Prerequisites" },
  { id: "nginx", label: "Nginx Configuration" },
  { id: "compose", label: "Compose Configuration" },
  { id: "start", label: "Start Nginz" },
];