import mongoose,{Schema,model,models} from "mongoose";
import bcrypt from "bcryptjs";


// declare interface types 
export interface IUser{
    email:string;
    password:string;
    _id?:mongoose.Types.ObjectId;
    createdAt?:Date;
    updatedAt?:Date
}

// now use interface here 

const userSchema=new Schema<IUser>({
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },

},
{
    timestamps:true
})

// apply hooks 
userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

const User=models?.User || model<IUser>("User",userSchema)

export default User 
