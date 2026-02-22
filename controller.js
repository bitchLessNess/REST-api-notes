
const asyncHandler = require("./asyncHandler");
const User = require('./schema')

//Create User
// ---> will use the POST method in router

const createUser = asyncHandler(async(req, res)=>{
    const user = await User.create(req.body);

    res.status(201).json({
        success: true,
        data : user
    });
});


//GET ALL USERS
// ---> will use the get method to get all the users

const getUsers= asyncHandler(async(req, res)=>{
    const user = await User.find();

    res.json({
        success: true,
        count : user.length,
        data: user
    })
})

// GET SINGLE USER
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    success: true,
    data: user
  });
});

// UPDATE USER
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    success: true,
    data: user
  });
});


//Delete user
const deleteUser = asyncHandler( async(req, res)=>{
    const user = await User.findByIdAndDelete(req.params.id);

    if(!user){
        return res.status(404).json({
            message:"USer Not found"
        })
    }
    res.json({
        success: true,
        message: "user deleted"
    })
})

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};