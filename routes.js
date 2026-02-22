const express = require('express');
const router = express.Router();
const path = require('path')

const  {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("./controller")

router.get("/", (req, res,next)=>{
    res.sendFile(path.join(__dirname, "index.html"));
});

router.route("/userz")
.post(createUser)
.get(getUsers);

router.route("/:id")
.get(getUserById)
.put(updateUser)
.delete(deleteUser);


module.exports = router;
