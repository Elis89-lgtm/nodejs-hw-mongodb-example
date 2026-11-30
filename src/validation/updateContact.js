import Joi from 'joi';
import { CONTACT_TYPES } from '../constants/contactType.js';

export const updateContactSchema = Joi.object({
  name: Joi.string().min(3).max(20),
  phoneNumber: Joi.string().min(8).max(12),
  email: Joi.string().email(),
  isFavourite: Joi.boolean().optional(),
  contactType: Joi.string().valid(...CONTACT_TYPES),
});
