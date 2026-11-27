const { MongoClient } = require("mongodb");

//MongoDB connection URL
const url = "mongodb://127.0.0.1:27017";

// Create MongoDB Client
const client = new MongoClient(url);

// Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully!");
        const db = client.db("collegeDB");
        const collection = db.collection("students");
        const result = await collection.insertMany([{
            name: "Rupam4",
            age: 26,
            course: "MTECH",
            city: "Chennai"
        },
        {
            name: "Rupam3",
            age: 26,
            course: "MTECH",
            city: "Chennai"
        },
        {
            name: "Rupam2",
            age: 26,
            course: "MTECH",
            city: "Chennai"
        },
        {
            name: "Rupam1",
            age: 26,
            course: "MTECH",
            city: "Chennai"
        },
        {
            name: "Rupam",
            age: 26,
            course: "MTECH",
            city: "Chennai"
        }]);

        console.log("Student Inserted Successfully!");
        console.log("Inserted ID:", result.insertedId);

        const students = await collection.find({}).toArray();

        console.log("All Student Records:");
        console.log(students);
    } catch (error) {
        console.log("Connection Error : ", error);
    } finally {
        await client.close();
        console.log("MongoDB Connection Closed")
    }
}

// Call the function
connectDB();