const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/ChatApp");
}

const allChats = [
  {
    from: "anurag",
    to: "shanu",
    msg: "send me your number",
    created_at: new Date(),
  },
  {
    from: "shanu",
    to: "anurag",
    msg: "I will send it in 5 minutes",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "priya",
    msg: "Are you coming to class today?",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "rahul",
    msg: "Yes, I am on the way",
    created_at: new Date(),
  },
  {
    from: "neha",
    to: "amit",
    msg: "Please share the notes",
    created_at: new Date(),
  },
  {
    from: "amit",
    to: "neha",
    msg: "Sure, I will send them tonight",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
