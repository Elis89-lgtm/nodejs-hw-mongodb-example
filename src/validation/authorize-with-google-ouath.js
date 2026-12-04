import Joi from 'joi';

export const authorizeWithGoogleOauthValidationSchema = Joi.object({
  code: Joi.string().required(),
});
