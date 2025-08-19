import { honoBuilder } from 'hono-builder'
import { renderer } from './renderer'

const builder = honoBuilder()
builder.use(renderer)

export default builder
