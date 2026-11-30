import { Router } from 'express';

import {
  createContactController,
  deleteContactController,
  getAllContactsController,
  getContactByIdController,
  patchContactController,
  uploadContactsAvatarController,
  upsertContactController,
} from '../controllers/contacts.controller.js';
import { createContactSchema } from '../validation/createContact.js';
import { validateBody } from '../middlewares/validate-body-middleware.js';
import { updateContactSchema } from '../validation/updateContact.js';
import { validateMongoDBId } from '../middlewares/validate-mongo-id.js';
import { authenticate } from '../middlewares/authenticate-middleware.js';
import { upload } from '../middlewares/multer.js';

const contactsRouter = Router();
contactsRouter.use(authenticate);
contactsRouter.use('/:contactId', validateMongoDBId('contactId'));

contactsRouter.get('/', getAllContactsController);
contactsRouter.get('/:contactId', getContactByIdController);
contactsRouter.post(
  '/',
  upload.single('photo'),
  validateBody(createContactSchema),
  createContactController,
);

contactsRouter.put(
  '/:contactId',
  validateBody(createContactSchema),
  upsertContactController,
);

contactsRouter.post(
  '/:contactId/upload-avatar',
  upload.single('photo'),
  uploadContactsAvatarController,
);

contactsRouter.patch(
  '/:contactId',
  upload.single('photo'),
  validateBody(updateContactSchema),
  patchContactController,
);
contactsRouter.delete('/:contactId', deleteContactController);
export default contactsRouter;
