import createHttpError from 'http-errors';
import { ENV_VARS } from '../constants/envVars.js';
import { getEnvVar } from './getEnvVar.js';
import { saveFileToCloudinary } from './save-file-to-cloudinary.js';
import { saveFileToLocal } from './save-file-to-local.js';

export const saveFile = async (file) => {
  const strategy = getEnvVar(ENV_VARS.FILE_SAVING_STRATEGY);

  if (strategy === 'cloudinary') {
    return await saveFileToCloudinary(file);
  }

  if (strategy === 'local') {
    return await saveFileToLocal(file);
  }

  throw createHttpError(500, 'Unknown file storage policy');
};
