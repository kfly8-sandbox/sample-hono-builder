import { Hono } from 'hono'

const builder = new Hono()

import { renderer } from './renderer'
builder.use(renderer)

export default builder
