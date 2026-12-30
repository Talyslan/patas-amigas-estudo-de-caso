import type { ReactNode } from "react";
import {
  FacebookLogo,
  InstagramLogo,
  ShieldCheck,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { FooterColumn } from "@/components/ui/components/FooterColumn";
import { NavList } from "@/components/ui/components/NavList";
import { SocialLinks } from "@/components/ui/components/SocialLinks";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Badge } from "@/components/ui/primitives/Badge";
import { Grid } from "@/components/ui/primitives/Grid";
import { Paper } from "@/components/ui/primitives/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { siteContact } from "@/config/contact";
import {
  footerCommitment,
  footerSectionHeadings,
  footerSocials,
} from "@/features/shell/data/footer";
import { footerNavGroup } from "@/features/shell/data/navigation";
import type { SocialLabel } from "@/types/navigation";

const socialIcons: Record<SocialLabel, ReactNode> = {
  Instagram: <InstagramLogo size={20} weight="duotone" aria-hidden="true" />,
  Facebook: <FacebookLogo size={20} weight="duotone" aria-hidden="true" />,
  YouTube: <YoutubeLogo size={20} weight="duotone" aria-hidden="true" />,
};

const socialLinks = footerSocials.map((social) => ({
  label: social.label,
  href: social.href,
  handle: social.handle,
  icon: socialIcons[social.label],
}));

export function FooterColumns() {
  return (
    <Grid cols="three" gap="md">
      <FooterColumn title={footerNavGroup.title} tone="dark">
        <NavList
          links={footerNavGroup.links}
          ariaLabel="Navegação do rodapé — Explorar"
          orientation="column"
          variant="subtle"
          tone="dark"
        />
      </FooterColumn>
      <FooterColumn title={footerSectionHeadings.contact} tone="dark">
        <Stack gap="xs">
          <Anchor href={`mailto:${siteContact.email}`} variant="link" tone="dark" wrap="breakAll">
            {siteContact.email}
          </Anchor>
          <Anchor href={`tel:${siteContact.phone}`} variant="link" tone="dark" wrap="breakAll">
            {siteContact.phoneDisplay}
          </Anchor>
        </Stack>
      </FooterColumn>
      <FooterColumn title={footerSectionHeadings.socials} tone="dark">
        <SocialLinks links={socialLinks} ariaLabel="Redes sociais da Patas Amigas" tone="dark" />
      </FooterColumn>
      <FooterColumn title={footerSectionHeadings.hours} tone="dark">
        <Text size="sm" tone="invertedMuted">
          {siteContact.hours}
        </Text>
      </FooterColumn>
      <FooterColumn title={footerSectionHeadings.commitment} tone="dark">
        <Paper tone="dark" padding="md">
          <Stack gap="sm" align="start">
            <Badge variant="bare" tone="inverted">
              <ShieldCheck size={16} aria-hidden="true" />
              {footerCommitment.badge}
            </Badge>
            <Text size="sm" tone="invertedMuted">
              {footerCommitment.description}
            </Text>
          </Stack>
        </Paper>
      </FooterColumn>
    </Grid>
  );
}
