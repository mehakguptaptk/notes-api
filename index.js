import express from "express"
const app = express()

app.use(express.json())

function validateNotes(title,content) {
  if (typeof (title) !== "string" ||
    typeof (content) !== "string" ||
    (!title.trim())
    || (!content.trim())) {
    return false
  }
    return true
}

// middleware
function validateNotesMiddleware(req, res, next) {
  if (!validateNotes(req.body.title, req.body.content)) {
    return res.status(400).json({
      "message":"invalid note"
    })
  }
  next()
}

let counter = 0;
const notes = []
// checking api
app.get('/health', (req, res) => {
// to send json
  res.json({
    "status": "ok",
    "message": "API is healthy"});
})

// putting notes
app.post('/notes', validateNotesMiddleware, (req,res) => {
    counter++;
    // object creation 
    const note = {
      id: counter,
      title: req.body.title,
      content: req.body.content
    }
    // pushing objects in array so that key value appears
    notes.push(note)
    res.status(201).json(notes)
 
})

// getting notes
app.get('/notes', (req, res) => {
  // getting whole array of notes
  res.status(201).json({
    notes
  })
})

// getting notes with specific id
app.get('/notes/:id', (req, res) => {
  // getting specoific note
  // if index goes out of bound
  const id = Number(req.params.id)
  // handleing error in case of id
  let note=notes.find(notes=>notes.id===id)
  if (!note) {
    res.status(404)
    res.json({
      "message": "this id note does not exists"
    })
  }
  else {
    res.status(201).json({
      note
    })
  }
})


// updating already existing notes
app.put('/notes/:id', validateNotesMiddleware,(req,res) => {
  const id = Number(req.params.id)
  const note=notes.find(notes=>notes.id===id)
  if (!note) {
    // notes do not existing
    // chianing
    return res.status(404).json({
      "message": "note do not exist"
    })
  }
      note.title = req.body.title
    note.content = req.body.content
    res.json(note)
  
})

// to delete a note from an array
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id)
  const index=notes.findIndex(note=>note.id===id)
  if (index===-1) {
    res.status(404).json({
      "message": "This id note doesn't exist"
    })
  }
  else {
    notes.splice(index, 1)
    res.json({
      "message": `note of id ${id} successfully deleted`
    })
  }
})


app.listen(5000, () => {
  console.log("server is running at localhost 5000")
})