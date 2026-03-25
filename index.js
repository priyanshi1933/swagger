import express from 'express';
import {swaggerDocs} from './swagger.js'; 
import router from './router.js';


const app=express();
const port=3000;

app
  .use(express.json())
  .use(router)
  .listen(port, () => {
    console.log(`Listening at http://localhost:${port}`)
    swaggerDocs(app, port)
  })
