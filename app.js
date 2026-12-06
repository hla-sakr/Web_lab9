// const express = require('express');
// const app = express();

// import Router from './Router.js';

// // middleware function should be writen first before the endpoint is defined
// function logger(req, res, next) {
//     console.log("Middleware reached successfully");
// }

// app.use(logger);
// app.use("/router", Router);


// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// })

const express= require('express');
const mongoose= require('mongoose')
const Books = require('./Books.js');
const app= express();

const dbURI= "mongodb+srv://sakrhala2_db_user:cADIosgjgAM5T7tj@mycluster.zvsv71f.mongodb.net";

const connectToDatabase= async () => {
    try {
        await mongoose.connect(dbURI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};


app.use(express.json());
const books = [
    { id: 1, title: "book1", author: "Author 1" },
    { id: 2, title: "book2", author: "Author 2" },
    { id: 3, title: "book3", author: "Author 3" }
];


app.get ("/books", (req, res) => { 
   // console.log(books);
    res.json(Books);
}
);

//:id is a route parameter.
//parseInt To convert "2" into the number 2.
// app.get ("/books/:id", (req, res) => {
//     const book = Books.find(b => b.id === parseInt(req.params.id));
//     if (!book) {
//         return res.status(404).json({ error: "Book not found" });
//     }
//     res.json(book);
// }
// );

app.post("/books", async (req, res, next) => {
  try {
    const savedBook = await Books.create(req.body);
    res.status(201).json(savedBook);
  } catch (error) {
    next(error);
  }
});

// app.delete ("/books/:id", (req, res) => {
//     const deletedbook = Books.find(b => b.id === parseInt(req.params.id));
//     if (!deletedbook) {
//         return res.status(404).json({ error: "Book not found" });
//     }
// }
// );


app.listen(5000, async () => {
    console.log("Server listening on port 5000");
    await connectToDatabase();
})

