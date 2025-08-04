// *************** IMPORT LIBRARY ***************
import mongoose from 'mongoose';
const { Schema } = mongoose;

// *************** MODEL Schema: School Address
const SchoolAddressSchema = new Schema({
  // Name of street school
  street: String,

  // Name of city school
  city: String,

  // Name of province school
  province: String,

  // Name of postal code school
  postal_code: String,
});

// *************** MODEL Schema: school
const SchoolSchema = new Schema(
  {
    // First name for the school
    legal_name: { type: String, required: true },

    // Last name for the school
    commercial_name: { type: String, required: true },

    // Address for the school
    address: [SchoolAddressSchema],

    // email for the school
    email: { type: String, required: true },

    // phone number for the school
    phone_number: { type: String, required: true, maxlength: 12 },

    // student who enroll to the school
    student_id: [{ type: Schema.Types.ObjectId, ref: 'student' }],

    // teacher that working in the school
    teacher_id: [{ type: Schema.Types.ObjectId, ref: 'teacher' }],

    // Staff that working in the school
    staff_id: [{ type: Schema.Types.ObjectId, ref: 'staff' }],

    // Status for the school
    status: { type: String, enum: ['ACTIVE', 'DELETED'], default: 'ACTIVE' },

    // Delete at for the school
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
export default mongoose.model('school', SchoolSchema);
