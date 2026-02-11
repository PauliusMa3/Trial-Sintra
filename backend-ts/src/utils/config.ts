import dotenv from "dotenv";
dotenv.config();
import { z } from 'zod';
import { Platform } from "../constants/enums";

const envSchema = z.object({
  OPENAI_API_KEY: z.string()
    .min(1, 'OPENAI_API_KEY is required'),
  OPENAI_MODEL: z.string(),
  PORT: z.string()
    .optional()
    .default('3001')
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1).max(65535)),
  NODE_ENV: z.enum(['development', 'production', 'test'])
    .optional()
    .default('development'),
  RATE_LIMIT_GLOBAL_WINDOW_MS: z.string()
    .optional()
    .default('900000')
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1000)),
  RATE_LIMIT_GLOBAL_MAX: z.string()
    .optional()
    .transform((val) => val ? parseInt(val, 10) : undefined)
    .pipe(z.number().min(1).optional()),
  RATE_LIMIT_GENERATION_WINDOW_MS: z.string()
    .optional()
    .default('300000')
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1000)),
  RATE_LIMIT_GENERATION_MAX: z.string()
    .optional()
    .transform((val) => val ? parseInt(val, 10) : undefined)
    .pipe(z.number().min(1).optional()),
  CORS_ORIGINS: z.string()
    .optional()
    .transform((val) => val ? val.split(',').map((s) => s.trim()) : undefined),
});

function validateEnv() {
  try {
    return envSchema.parse({
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
      OPENAI_MODEL: process.env.OPENAI_MODEL,
      PORT: process.env.PORT,
      NODE_ENV: process.env.NODE_ENV,
      RATE_LIMIT_GLOBAL_WINDOW_MS: process.env.RATE_LIMIT_GLOBAL_WINDOW_MS,
      RATE_LIMIT_GLOBAL_MAX: process.env.RATE_LIMIT_GLOBAL_MAX,
      RATE_LIMIT_GENERATION_WINDOW_MS: process.env.RATE_LIMIT_GENERATION_WINDOW_MS,
      RATE_LIMIT_GENERATION_MAX: process.env.RATE_LIMIT_GENERATION_MAX,
      CORS_ORIGINS: process.env.CORS_ORIGINS,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Environment configuration error', {
        errors: error.issues.map((err) => ({
          path: err.path.join('.'),
          message: err.message
        }))
      });
      process.exit(1);
    }
    throw error;
  }
}

export const env = validateEnv();

export const config = {
  platforms: {
    [Platform.Twitter]: {
      maxLength: 280,
      hashtagLimit: 3,
      name: 'Twitter/X'
    },
    [Platform.Instagram]: {
      maxLength: 2200,
      hashtagLimit: 30,
      name: 'Instagram'
    },
    [Platform.LinkedIn]: {
      maxLength: 3000,
      hashtagLimit: 5,
      name: 'LinkedIn'
    }
  },

  generation: {
    defaultPostCount: 5,
    model: env.OPENAI_MODEL,
    temperature: 0.8,
    maxTokens: 1000
  },

  cors: {
    origins: env.CORS_ORIGINS ?? (env.NODE_ENV === 'production' ? [] : true as const),
  },

  api: {
    timeout: 30000,
    retries: 2
  },

  rateLimits: {
    global: {
      windowMs: env.RATE_LIMIT_GLOBAL_WINDOW_MS,
      max: env.RATE_LIMIT_GLOBAL_MAX ?? (env.NODE_ENV === 'production' ? 100 : 1000),
    },
    generation: {
      windowMs: env.RATE_LIMIT_GENERATION_WINDOW_MS,
      max: env.RATE_LIMIT_GENERATION_MAX ?? (env.NODE_ENV === 'production' ? 10 : 50),
    },
  },
};