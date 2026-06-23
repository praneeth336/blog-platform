const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/posts', (req,res)=>{
  res.json([{id:1,title:'Welcome Post',content:'Hello World'}]);
});

app.post('/api/comments', (req,res)=>{
  res.json({message:'Comment added successfully'});
});

app.listen(5000, ()=>{
  console.log('Server running on port 5000');
});