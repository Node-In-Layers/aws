import { assert } from 'chai'
import { describe, it } from 'mocha'
import { schema } from '../../../src/aws/config.js'
import { AwsNamespace, AwsService } from '../../../src/types.js'

describe('/src/aws/config.ts', () => {
  describe('#schema', () => {
    it('should accept an empty aws root slice', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [AwsNamespace.root]: {},
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should accept services and awsClientProps', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [AwsNamespace.root]: {
          services: [AwsService.s3, AwsService.ssm],
          awsClientProps: {
            region: 'us-east-1',
          },
        },
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should reject when the aws root slice is missing', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
    it('should reject an unknown service name', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [AwsNamespace.root]: {
          services: ['not-a-service'],
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
  })
})
