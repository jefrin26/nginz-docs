import { useState } from "react";
import { navigationItems } from "../models/NavigationModel";

export function useNavigationViewModel() {
  const [activePage, setActivePage] = useState("introduction");

  const navigateTo = (id: string) => {
    setActivePage(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return {
    navigationItems,
    activePage,
    navigateTo,
  };
}