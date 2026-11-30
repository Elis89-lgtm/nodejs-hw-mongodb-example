import createHttpError from 'http-errors';

export const validateBody = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.validateAsync(req.body, {
      abortEarly: false,
      convert: true,
      allowUnknown: false,
    });
    next();
  } catch (err) {
    const error = createHttpError(400, 'Bad Request', {
      error: err.details,
    });
    next(error);
  }
};
