import type { ReactNode } from "react";
import {
  FacebookLogo,
  InstagramLogo,
  ShieldCheck,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { FooterColumn } from "@/components/ui/components/FooterColumn/FooterColumn";
import { NavList } from "@/components/ui/components/NavList/NavList";
import { SocialLinks } from "@/components/ui/components/SocialLinks/SocialLinks";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Badge } from "@/components/ui/primitives/Badge/Badge";
import { Grid } from "@/components/ui/primitives/Grid/Grid";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { siteContact } from "@/config/contact/contact";
import type { SocialLabel } from "@/types/navigation";

const exploreLinks = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

const socialIcons: Record<SocialLabel, ReactNode> = {
  Instagram: <InstagramLogo size={20} weight="duotone" aria-hidden="true" />,
  Facebook: <FacebookLogo size={20} weight="duotone" aria-hidden="true" />,
  YouTube: <YoutubeLogo size={20} weight="duotone" aria-hidden="true" />,
};

const socialLinks = [
  {
    label: "Instagram" as const,
    href: "https://www.instagram.com/patasamigas",
    handle: "@patasamigas",
    icon: socialIcons.Instagram,
  },
  {
    label: "Facebook" as const,
    href: "https://www.facebook.com/patasamigas",
    handle: "/patasamigas",
    icon: socialIcons.Facebook,
  },
  {
    label: "YouTube" as const,
    href: "https://www.youtube.com/@patasamigas",
    handle: "@patasamigas",
    icon: socialIcons.YouTube,
  },
];

export function FooterColumns() {
  return (
    <Grid cols="three" gap="md">
      <FooterColumn title="Explorar" tone="dark">
        <NavList
          links={exploreLinks}
          ariaLabel="Navegação do rodapé — Explorar"
          orientation="column"
          variant="subtle"
          tone="dark"
        />
      </FooterColumn>
      <FooterColumn title="Contato" tone="dark">
        <Stack gap="xs">
          <Anchor href={`mailto:${siteContact.email}`} variant="link" tone="dark" wrap="breakAll">
            {siteContact.email}
          </Anchor>
          <Anchor href={`tel:${siteContact.phone}`} variant="link" tone="dark" wrap="breakAll">
            {siteContact.phoneDisplay}
          </Anchor>
        </Stack>
      </FooterColumn>
      <FooterColumn title="Redes sociais" tone="dark">
        <SocialLinks links={socialLinks} ariaLabel="Redes sociais da Patas Amigas" tone="dark" />
      </FooterColumn>
      <FooterColumn title="Horários" tone="dark">
        <Text size="sm" tone="invertedMuted">
          {siteContact.hours}
        </Text>
      </FooterColumn>
      <FooterColumn title="Compromisso" tone="dark">
        <Paper tone="dark" padding="md">
          <Stack gap="sm" align="start">
            <Badge variant="bare" tone="inverted">
              <ShieldCheck size={16} aria-hidden="true" />
              Adoção responsável
            </Badge>
            <Text size="sm" tone="invertedMuted">
              Castração, vacinação e acompanhamento
            </Text>
          </Stack>
        </Paper>
      </FooterColumn>
    </Grid>
  );
}
