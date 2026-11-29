import { Schema, model } from 'mongoose';
import { CONTACT_TYPES } from '../../constants/contactType.js';

const contactSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    isFavourite: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    contactType: {
      type: String,
      enum: CONTACT_TYPES,
      required: true,
      default: 'personal',
    },
    photo: {
      type: String,
      required: false,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);
export const Contact = model('Contact', contactSchema);
