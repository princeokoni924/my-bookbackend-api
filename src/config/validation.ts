import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().default(8002),
  HOST: Joi.string().default('0.0.0.0'),
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  // ISSUER_BASE_URL_DOMAIN: Joi.string().required(),
  // AUTH0_AUDIENCE: Joi.string().required(),
});