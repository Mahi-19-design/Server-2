const express = require("express");

const app = express();

const users = [
  { id: 1, name: "alex volkov", role: "buisnessman" },
  { id: 2, name: "kai young", role: "entreprenuer" }
];

app.get("/", (req, res) => {
  res.send("Express server is running ");
});

app.get("/users", (req, res) => {
  res.status(200).json(users);
  console.log("list of user" , users)
});

app.get("/user/test/:user_id" , (req, res) => {
    console.log(req)
    res.status(200).json(users);
    
})

app.get("/user/testing/:user_name" , (req,res)=>{
    console.log(req);
    console.log(req.params)
    res.status(200).json(users)
    // res.send("its a user  data all fetched")
})

app.get("/app/:txt" , (req,res) => {    // hereby the code od /app with params and apps both have saqme route  so bcsz of using the dynamic routing through params the code will direct to params route no matter whate 
    console.log(req.params);
    console.log(req);
    res.send("dynamic route")
})
app.get("/app/one" , (req,res) => {
    console.log(req.params);
    console.log(req);
    res.send("static route")
})

app.get("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});