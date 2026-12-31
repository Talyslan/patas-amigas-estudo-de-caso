import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { MapCard } from "@/components/ui/components/MapCard/MapCard";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import type { SiteContact } from "@/services/SiteService";

type SiteLocationBandProps = {
  contact: SiteContact;
};

export function SiteLocationBand({ contact }: SiteLocationBandProps) {
  return (
    <Section tone="muted" spacing="compact">
      <Container>
        <Stack gap="md">
          <Heading level={2}>Onde estamos</Heading>
          <MapCard
            address={contact.address}
            hours={contact.hours}
            action={
              <Anchor
                href={contact.mapsUrl}
                variant="outline"
                size="md"
                external
                ariaLabel="Abrir no Google Maps (abre em nova aba)"
              >
                <MapPin size={18} aria-hidden="true" />
                Abrir no Google Maps
              </Anchor>
            }
          />
        </Stack>
      </Container>
    </Section>
  );
}
