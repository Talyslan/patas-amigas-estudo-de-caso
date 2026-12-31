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
import type { SiteChrome } from "@/services/SiteService";
import type { SocialLabel } from "@/types/navigation";

const socialIcons: Record<SocialLabel, ReactNode> = {
  Instagram: <InstagramLogo size={20} weight="duotone" aria-hidden="true" />,
  Facebook: <FacebookLogo size={20} weight="duotone" aria-hidden="true" />,
  YouTube: <YoutubeLogo size={20} weight="duotone" aria-hidden="true" />,
};

type FooterColumnsProps = {
  chrome: SiteChrome;
};

export function FooterColumns({ chrome }: FooterColumnsProps) {
  const { navigation, footer, contact } = chrome;
  const socialLinks = footer.socials.map((social) => ({
    label: social.label,
    href: social.href,
    handle: social.handle,
    icon: socialIcons[social.label],
  }));

  return (
    <Grid cols="three" gap="md">
      <FooterColumn title={navigation.footerNavGroup.title} tone="dark">
        <NavList
          links={navigation.footerNavGroup.links}
          ariaLabel="Navegação do rodapé — Explorar"
          orientation="column"
          variant="subtle"
          tone="dark"
        />
      </FooterColumn>
      <FooterColumn title={footer.sectionHeadings.contact} tone="dark">
        <Stack gap="xs">
          <Anchor href={`mailto:${contact.email}`} variant="link" tone="dark" wrap="breakAll">
            {contact.email}
          </Anchor>
          <Anchor href={`tel:${contact.phone}`} variant="link" tone="dark" wrap="breakAll">
            {contact.phoneDisplay}
          </Anchor>
        </Stack>
      </FooterColumn>
      <FooterColumn title={footer.sectionHeadings.socials} tone="dark">
        <SocialLinks links={socialLinks} ariaLabel="Redes sociais da Patas Amigas" tone="dark" />
      </FooterColumn>
      <FooterColumn title={footer.sectionHeadings.hours} tone="dark">
        <Text size="sm" tone="invertedMuted">
          {contact.hours}
        </Text>
      </FooterColumn>
      <FooterColumn title={footer.sectionHeadings.commitment} tone="dark">
        <Paper tone="dark" padding="md">
          <Stack gap="sm" align="start">
            <Badge variant="bare" tone="inverted">
              <ShieldCheck size={16} aria-hidden="true" />
              {footer.commitment.badge}
            </Badge>
            <Text size="sm" tone="invertedMuted">
              {footer.commitment.description}
            </Text>
          </Stack>
        </Paper>
      </FooterColumn>
    </Grid>
  );
}
