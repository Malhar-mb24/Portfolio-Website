import { profile } from "./profile";

export interface NavItem {
  id: string;
  label: string;
  to: string;
  index: string;
  end?: boolean;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", to: "/", index: "01", end: true },
  { id: "projects", label: "Projects", to: "/projects", index: "02" },
  { id: "about", label: "About", to: "/about", index: "03" },
  { id: "contact", label: "Contact", to: "/contact", index: "04" },
];

export const navContact = {
  email: profile.contact.email,
};
