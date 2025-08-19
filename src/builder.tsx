import { honoBuilder } from 'hono-builder'
import { renderer } from './renderer'
import { LinearRouter } from 'hono/router/linear-router'

const builder = honoBuilder({ router: new LinearRouter() })
builder.use(renderer)

export default builder
