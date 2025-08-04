// *************** IMPORT LIBRARY ***************
import mongoose from 'mongoose';
const { Schema } = mongoose;

// *************** MODEL Schema: User
const UserSchema = new Schema(
  {
    // Entity the user belong to
    entity: {
      type: String,
      enum: ['SCHOOL', 'ACADEMIC'],
      required: true,
    },

    // email for the user
    email: { type: String, required: true, unique: true },

    // Password for user
    password: { type: String, required: true },

    // Mobile phone number for user
    mobile_phone: { type: String, maxlength: 12, required: true },

    // role for the user
    role: { type: String, enum: ['STUDENT', 'TEACHER'] },

    // Status for the User
    status: { type: String, enum: ['ACTIVE', 'DELETED'], default: 'ACTIVE' },

    //
    ref_id: { type: Schema.Types.ObjectId },

    // Delete At for the user
    deleted_at: { type: Date },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

// *************** EXPORT MODULE ***************
export default mongoose.model('user', UserSchema);
