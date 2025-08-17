
const express = require("express");
const router = express.Router();
const UserModel = require("./user");
const PostModel = require("./post");
const app = express();
app.use(router)
const port = process.env.PORT || 4001;
router.get("/", (req, res) => {
    res.send("<h1> Hello ,Data Association Page</h1>")
})
// Assuming you have already defined and imported the `UserModel` at this point

router.get("/createUser", async (req, res) => {
    try {
        // Creating a new user using the UserModel
        let createdUser = await UserModel.create({
            user_name: "shubh",
            password: "shubh",
            posts: [],
            email: "shubh@gmail.com",
            full_name: "shubh singh"
        });

        // Sending the created user as a response
        res.send(createdUser);
    } catch (error) {
        // Handle any errors that occur during the creation process
        console.error("Error creating user:", error);
        res.status(500).send("Internal Server Error");
    }
});
router.get("/finduser", async (req, res) => {
    const user = await UserModel
        .findOne({ _id: "6556640bbef969218fed0562" })
        .populate('post')

    res.send(user);
})
router.get("/createPost", async (req, res) => {
    try {
        const createdPost = await PostModel.create({
            postText: "Hello data_association",
            user: "6556640bbef969218fed0562",
        });
        // res.send(createdPost);
        const user = await UserModel.findOne({ _id: "6556640bbef969218fed0562" })
        user?.posts.push(createdPost._id);
        await user?.save();
        res.send("done");
    }
    catch (error) {
        console.error("Error creating user:", error);
        res.status(500).send("Internal Server Error");
    }
})

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});

