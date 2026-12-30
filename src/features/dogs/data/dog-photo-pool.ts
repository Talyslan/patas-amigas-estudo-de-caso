import type { LocalImage } from "@/types/media";

export const dogPhotoPool: LocalImage[] = [
  {
    src: "/images/dogs/bolinha.webp",
    alt: "Cachorro de pelo caramelo e marrom com a boca aberta e a língua de fora, ao ar livre.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/dogs/luna.webp",
    alt: "Border collie de pelo preto e branco sentado feliz em meio à vegetação.",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/dogs/tofu.webp",
    alt: "Cachorro pequeno de pelo branco e castanho, com orelhas erguidas, olhando para a câmera sobre fundo verde desfocado.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/dogs/mel.webp",
    alt: "Golden retriever de pelo dourado correndo feliz em um campo de grama seca, com a língua de fora.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/dogs/rex.webp",
    alt: "Retrato de um pastor alemão de pelo escuro olhando para a câmera.",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/dogs/nina.webp",
    alt: "Cachorro idoso de pelo claro descansando com a cabeça apoiada em uma cama, em ambiente interno aconchegante.",
    width: 800,
    height: 1000,
  },
];

export function dogPhotoSet(index: number): LocalImage[] {
  const length = dogPhotoPool.length;
  return [0, 1, 2, 3].map((offset) => dogPhotoPool[(index + offset) % length]);
}
