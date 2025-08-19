import builder from '../builder'

builder.get('/', (c) => {
  return c.render(<h1>Hello World!!</h1>)
})
