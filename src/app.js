import express from "express"
import { Note } from "./models/note.models.js"
import router from "./routes/note.routes.js"
const app = express()

app.use(express.json())
// registering the router for all requests
app.use("/notes",router);

// checking api
app.get('/health', (req, res) => {
// to send json
  res.json({
    "status": "ok",
    "message": "API is healthy"});
})

export{app}

