export type NavLink = {
  href: string;
  label: string;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
};

export type SocialLabel = "Instagram" | "Facebook" | "YouTube";

export type SocialLink = {
  label: SocialLabel;
  handle: string;
  href: string;
};

export type ContactInfo = {
  email: string;
  phone: string;
  phoneDisplay: string;
  address: string;
  hours: string;
};
