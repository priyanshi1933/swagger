import swaggerJsdoc from 'swagger-jsdoc'; 
import * as swaggerUi from 'swagger-ui-express'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Employee API',
      description: 'Example of CRUD API ',
      version: '1.0.0',
    },
  },
  apis: ['./router.js'], 
}

const swaggerSpec = swaggerJsdoc(options)

export function swaggerDocs(app, port) {
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
  app.get('/docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })
}