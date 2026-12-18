import { z } from 'zod'
import { AwsNamespace, AwsService } from '../types.js'

const awsServiceSchema = z.enum(AwsService)

/**
 * Domain config schema for {@link AwsNamespace.root}.
 * Validates the post-globals system config slice.
 */
export const schema = z.looseObject({
  [AwsNamespace.root]: z.object({
    services: z.array(awsServiceSchema).optional(),
    awsClientProps: z.record(z.string(), z.any()).optional(),
    httpsAgent: z.any().optional(),
  }),
})
