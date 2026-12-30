import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export function resolvePublicFile(src: string): string {
  return path.join(process.cwd(), "public", src.replace(/^\//, ""));
}

export function publicFileExists(src: string): boolean {
  return existsSync(resolvePublicFile(src));
}

function readUInt24LE(buffer: Buffer, offset: number): number {
  return buffer[offset] | (buffer[offset + 1] << 8) | (buffer[offset + 2] << 16);
}

function readUInt16LE(buffer: Buffer, offset: number): number {
  return buffer[offset] | (buffer[offset + 1] << 8);
}

export function readWebpDimensions(src: string): { width: number; height: number } {
  const buffer = readFileSync(resolvePublicFile(src));
  const chunk = buffer.toString("ascii", 12, 16);

  if (chunk === "VP8X") {
    return {
      width: readUInt24LE(buffer, 24) + 1,
      height: readUInt24LE(buffer, 27) + 1,
    };
  }

  if (chunk === "VP8 ") {
    return {
      width: readUInt16LE(buffer, 26) & 0x3fff,
      height: readUInt16LE(buffer, 28) & 0x3fff,
    };
  }

  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }

  throw new Error(`Unsupported WebP chunk: ${chunk}`);
}
