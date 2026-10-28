import config from '@payload-config'
import {
  REST_GET,
  REST_POST,
  REST_PATCH,
  REST_DELETE,
  REST_OPTIONS,
  REST_PUT,
} from '@payloadcms/next/routes'
type Handler = ReturnType<typeof REST_GET>
function configured(handler: Handler): Handler {
  return async (request, args) => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)
      return Response.json(
        { message: 'CMS unavailable until the database is configured.' },
        { status: 503 },
      )
    return handler(request, args)
  }
}
export const GET = configured(REST_GET(config))
export const POST = configured(REST_POST(config))
export const PATCH = configured(REST_PATCH(config))
export const DELETE = configured(REST_DELETE(config))
export const OPTIONS = configured(REST_OPTIONS(config))
export const PUT = configured(REST_PUT(config))
