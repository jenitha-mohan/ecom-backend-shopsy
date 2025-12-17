// const mongoose = require("mongoose");

// const cartSchema = new mongoose.Schema(
//   {
//     id: { type: Number, required: true, unique: true }, 
//     name: { type: String, required: true },
//     price: { type: Number, required: true },
//     image: { type: String, required: true },
//     description: { type: String, required: true },
//     quantity: { type: Number, required: true }
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("carts", cartSchema);
const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  user:{//foreign key
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",required:true,
  },
  products:[
    {
      product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products",required:true,
      },
      quantity:{
        type:Number,required:true,min:1,default:1
      },
    }
  ]

})
module.exports = mongoose.model("carts", cartSchema);