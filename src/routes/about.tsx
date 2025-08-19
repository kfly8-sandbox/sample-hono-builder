import builder from '../builder'

builder.get('/about', (c) => {
  return c.render(
    <div>
      <h1>About Page</h1>
      <p>This is the about page using hono-builder.</p>
    </div>
  )
})
