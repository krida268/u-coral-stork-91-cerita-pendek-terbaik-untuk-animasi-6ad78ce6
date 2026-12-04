import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = `Di pasar malam, Bima menjual bayangannya demi sebutir kelereng bercahaya. 'Besok pagi ia kembali,' kata penjual itu sambil melipat bayangan Bima seperti kain.

Pagi harinya matahari terbit, tapi kaki Bima bersih tanpa bayangan. Di meja makan, Ibu menata tiga piring, bukan empat. Di jalan, orang menabrak bahunya tanpa menoleh. Kelereng itu bersinar di sakunya — tapi tak ada yang melihatnya.`;

const ending = `Malamnya Bima kembali ke pasar. Di panggung wayang kulit, layar putih menyala, dan di atasnya bayangannya menari, memerankan harinya: ditabrak, dilupakan, duduk sendiri. Penonton tertawa. Bima naik ke belakang layar dan ikut menari di samping bayangannya, mengikuti tiap geraknya. Tawa berubah jadi tepuk tangan.

Dalang tua itu tersenyum. 'Bayangan yang diajak pulang, pulang.' Bayangan itu melompat turun, menempel lagi di kaki Bima.

Pulang di bawah lampu jalan, bayangan Bima memanjang. Ia melambaikan tangan. Bayangannya membalas — setengah detik terlambat.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${opening}\n\n${ending}`, "utf8");
