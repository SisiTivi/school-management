// *************** IMPORT LIBRARY ***************
import mongoose from 'mongoose';
const { Schema } = mongoose;

// *************** MODEL Schema: Student Address
const StudentAddressSchema = new Schema({
  // Name of street student living
  street: String,

  // Name of city student living
  city: String,

  // Name of province student living
  province: String,

  // Name of postal code student living
  postal_code: String,
});

// *************** MODEL Schema: Student
const StudentSchema = new Schema(
  {
    // user id the student belongs to
    user_id: { type: Schema.Types.ObjectId, ref: 'user' },

    // First name for the student
    first_name: { type: String, required: true },

    // Last name for the student
    last_name: { type: String, required: true },

    // Civility for the user
    civility: {
      type: String,
      enum: ['MR', 'MRS'],
      default: 'MR',
      required: true,
    },

    // Address for the student
    address: [StudentAddressSchema],

    // school id the student belongs to
    school_id: { type: Schema.Types.ObjectId, ref: 'school', required: true },

    // Student School History
    school_history: [{ type: Schema.Types.ObjectId, ref: 'school' }],

    // Status for the Student
    status: { type: String, enum: ['ACTIVE', 'DELETED'], default: 'ACTIVE' },

    // date of birth for the user
    date_of_birth: { type: Date, required: true },

    // Delete at for the student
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
export default mongoose.model('student', StudentSchema);
