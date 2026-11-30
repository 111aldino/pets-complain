import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keluhan final si hewan peliharaan — teks ini tidak boleh diubah satu huruf pun.
const COMPLAINT_LINE =
  'She bought me a heated orthopedic bed for my "senior joints," then got offended I sleep in its shipping box like I pay rent there.';

const ENTRY_FILENAME = "entry.txt";
const FALLBACK_DIR = "/output";
const TEXT_ENCODING = "utf8" as const;

// Ambil folder tujuan dari environment, atau pakai folder bawaan bila kosong.
function resolveOutputDirectory(): string {
  const envValue = process.env.MAKEFUN_OUTPUT_DIR;
  const trimmed = envValue ? envValue.trim() : "";
  return trimmed.length > 0 ? envValue : FALLBACK_DIR;
}

// Siapkan folder tujuan — dibuat berjenjang bila belum tersedia.
function prepareFolder(targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
}

// Simpan teks keluhan ke file entry.txt di dalam folder tujuan.
function saveEntryText(targetDir: string, content: string): string {
  const destination = join(targetDir, ENTRY_FILENAME);
  writeFileSync(destination, content, TEXT_ENCODING);
  return destination;
}

function run(): void {
  const outputDir = resolveOutputDirectory();
  prepareFolder(outputDir);
  saveEntryText(outputDir, COMPLAINT_LINE);
}

run();
