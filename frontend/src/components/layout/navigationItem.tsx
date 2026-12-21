
import { NavLink } from "react-router-dom";

import type { NavigationItemData } from "../../Types/navigation";

interface NavigationItemProps {
  item: NavigationItemData;
}

export default function NavigationItem({
  item,
}: NavigationItemProps) {

  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      className={({ isActive }) =>
        `navigation-item ${isActive ? "active" : ""}`
      }
    >
      <Icon size={20} />

      <span>{item.label}</span>
    </NavLink>
  );
}
