import { readdir, lstat } from 'node:fs/promises';
import { join } from 'node:path';
const ISU = '508949';
let files = 0, directories = 0, size = 0n;
async function analyze(directory) {
    for (const entry of await readdir(directory)) {
        const path = join(directory, entry);
        const info = await lstat(path, { bigint: true });
        if (info.isDirectory()) {
            directories++;
            await analyze(path);
        } else if (info.isFile()) {
            files++;
            size += info.size;
        }
    }
}
await analyze('/data');
process.stdout.write(`${ISU}-${files}-${directories}-${size}\n`);
