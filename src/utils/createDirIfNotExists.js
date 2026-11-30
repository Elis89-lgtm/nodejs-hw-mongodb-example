import fs from 'node:fs/promises';

export const createDirIfNotExists = async (dir) => {
  await fs.mkdir(dir, { recursive: true });
};
