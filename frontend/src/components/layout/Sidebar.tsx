
import NavigationItem from "./navigationItem";

import { NavigationGroups } from "../../config/navigation";

import LogoDois from "../../assets/logo-NoBotton-NoLeftspace.png"

import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <img src={LogoDois} className="sidebar-logo" alt="Logo amarela com as letra r minúscula dentro da letra P seguidos das três letras principais (R P I)"/>
        <span>Digital Finance</span>
      </div>

      <nav className="sidebar-navigation">

        {NavigationGroups.map((group) => (
          <div
            className="navigation-group"
            key={group.title}
          >

            <span className="navigation-title">
              {group.title}
            </span>

            {group.items.map((item) => (
              <NavigationItem
                key={item.path}
                item={item}
              />
            ))}

          </div>
        ))}

      </nav>

      <div className="sidebar-footer">
        <span>Renault Performance Intelligence</span>
        <small>Development · v0.1</small>
      </div>

    </aside>
  );
}
