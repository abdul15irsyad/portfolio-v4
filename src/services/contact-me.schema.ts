import { z } from 'zod';

const MAX_LENGTH = 255;

export const createContactMeSchema = z.object({
  name: z
    .string({ required_error: 'field is required' })
    .trim()
    .min(1, 'field is required')
    .min(3, 'at least 3 characters')
    .max(MAX_LENGTH, `no more than ${MAX_LENGTH} characters`),
  address: z
    .string()
    .trim()
    .max(MAX_LENGTH, `no more than ${MAX_LENGTH} characters`)
    .nullish()
    .transform((value) => value || null),
  message: z
    .string({ required_error: 'field is required' })
    .trim()
    .min(1, 'field is required')
    .max(MAX_LENGTH, `no more than ${MAX_LENGTH} characters`),
});

export type CreateContactMeInput = z.infer<typeof createContactMeSchema>;

export const toValidationErrors = (error: z.ZodError) =>
  error.issues
    // one error per field (the first one is the most relevant)
    .filter(
      (issue, index, issues) =>
        issues.findIndex((i) => i.path[0] === issue.path[0]) === index,
    )
    .map((issue) => ({
      field: String(issue.path[0] ?? ''),
      code:
        issue.code === 'too_big'
          ? 'MAX'
          : issue.code === 'too_small' && issue.minimum === 1
            ? 'REQUIRED'
            : issue.code === 'too_small'
              ? 'MIN'
              : issue.message === 'field is required'
                ? 'REQUIRED'
                : 'INVALID',
      message: issue.message,
    }));
