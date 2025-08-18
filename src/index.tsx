import builder from './builder'

builder.get('/', (c) => {
  return c.render(<h1>Hello!!</h1>)
})

//import { Hono } from 'hono'
//function build(builder: Hono) {
//  const app = new Hono()
//
//  for (const route of builder.routes) {
//    const r = route as any
//    app.router.add(route.method, route.path, [route.handler, route])
//    app.routes.push(r)
//  }
//
//  return app
//}

export default builder
