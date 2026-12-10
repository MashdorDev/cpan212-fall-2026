import mongoose from 'mongoose';

// One account. The password itself is never saved, only a bcrypt hash of it.
const userSchema = new mongoose.Schema(
  {

    name: {
      type: String,
      require: [true, 'Name is required please 😡'],
      trim: true,
      minlength: [2, 'Name must be 2 to 100 characters'],
      maxlength: [100, 'Name must be 2 to 100 characters'],
    },
    email:{
        type:String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: [254, 'Email must be 254 characters or fewer'],
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email must look like name@example.com'],
      },
    passwordHash:{
      type:String,
      required:true,
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: {
      // res.json() calls this for every user. Send "id" instead of "_id", like the other models,
      // and never send the hash, not even to the user it belongs to.
      transform: function (doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.passwordHash;
        return ret;
      },
    },
  },
);

// The name "User" becomes the collection "users" in the database.
export const User = mongoose.model('User', userSchema);
