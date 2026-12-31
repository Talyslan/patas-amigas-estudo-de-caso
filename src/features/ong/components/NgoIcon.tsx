import type { ReactNode } from "react";
import { Dog, Heart, PawPrint, ShieldCheck, Users } from "@phosphor-icons/react/dist/ssr";
import type { NgoIconKey } from "@/features/ong/data/ngo/ngo";

const icons: Record<NgoIconKey, ReactNode> = {
  dog: <Dog size={28} weight="fill" aria-hidden="true" />,
  heart: <Heart size={28} weight="fill" aria-hidden="true" />,
  shield: <ShieldCheck size={28} weight="fill" aria-hidden="true" />,
  users: <Users size={28} weight="fill" aria-hidden="true" />,
  paw: <PawPrint size={28} weight="fill" aria-hidden="true" />,
};

type NgoIconProps = {
  iconKey: NgoIconKey;
};

export function NgoIcon({ iconKey }: NgoIconProps) {
  return icons[iconKey];
}
