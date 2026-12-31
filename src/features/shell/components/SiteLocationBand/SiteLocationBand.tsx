import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { MapCard } from "@/components/ui/components/MapCard/MapCard";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { siteContact } from "@/config/contact/contact";

export function SiteLocationBand() {
  return (
    <Section tone="muted" spacing="compact">
      <Container>
        <Stack gap="md">
          <Heading level={2}>Onde estamos</Heading>
          <MapCard
            address={siteContact.address}
            hours={siteContact.hours}
            action={
              <Anchor
                href={siteContact.mapsUrl}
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
