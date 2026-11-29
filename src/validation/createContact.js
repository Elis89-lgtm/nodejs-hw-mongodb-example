import Joi from 'joi';
import { CONTACT_TYPES } from '../constants/contactType.js';

export const createContactSchema = Joi.object({
  name: Joi.string().min(3).max(20).required(),
  phoneNumber: Joi.string().min(8).max(12).required(),
  email: Joi.string().email().required(),
  isFavourite: Joi.boolean().optional(),
  contactType: Joi.string()
    .valid(...CONTACT_TYPES)
    .default('personal')
    .required(),
});
