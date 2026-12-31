"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { Button } from "@/components/ui/primitives/Button/Button";
import { Form } from "@/components/ui/primitives/Form/Form";
import { Input } from "@/components/ui/primitives/Input/Input";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Stack } from "@/components/ui/primitives/Stack";
import { buildDogListHref, type DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import { withDogResultsAnchor } from "@/features/dogs/lib/results-anchor/results-anchor";

type DogSearchFormProps = {
  params: DogListParams;
};

export function DogSearchForm({ params }: DogSearchFormProps) {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const rawQuery = data.get("q");
    const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
    router.push(
      withDogResultsAnchor(buildDogListHref(params, { q: query || undefined, pagina: undefined })),
    );
  };

  return (
    <Stack gap="sm">
      <Form role="search" ariaLabel="Buscar cães" onSubmit={handleSubmit}>
        <Input
          key={params.q ?? ""}
          type="search"
          name="q"
          label="Buscar cães"
          hideLabel
          placeholder="Nome ou raça"
          defaultValue={params.q}
        />
        {params.porte ? <Input type="hidden" name="porte" defaultValue={params.porte} /> : null}
        {params.energia ? (
          <Input type="hidden" name="energia" defaultValue={params.energia} />
        ) : null}
        {params.sexo ? <Input type="hidden" name="sexo" defaultValue={params.sexo} /> : null}
        {params.favoritos ? <Input type="hidden" name="favoritos" defaultValue="1" /> : null}
        <Button type="submit" variant="primary">
          <MagnifyingGlass size={18} aria-hidden="true" />
          Buscar
        </Button>
      </Form>
      {params.q ? (
        <Stack direction="row" justify="start">
          <Link
            href={withDogResultsAnchor(
              buildDogListHref(params, { q: undefined, pagina: undefined }),
            )}
            variant="subtle"
          >
            Limpar busca
          </Link>
        </Stack>
      ) : null}
    </Stack>
  );
}
