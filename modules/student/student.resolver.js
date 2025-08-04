// *************** IMPORT LIBRARY ***************
import bcrypt from 'bcrypt';
import { ApolloError } from 'apollo-server';

// *************** IMPORT MODULE ***************
import StudentModel from './student.model.js';
import UserModel from '../user/user.model.js';
import SchoolModel from '../school/school.model.js';

// *************** IMPORT VALIDATOR ***************
import {
  ValidateStudentCreateInput,
  ValidateStudentUpdateInput,
} from './student.validator';

// *************** QUERY ***************
async function GetAllStudents() {
  try {
    const studentData = await StudentModel.find({
      status: 'ACTIVE',
    }).populate('user_id');

    return studentData;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

async function GetOneStudent(_, _id) {
  try {
    const getOneStudentData = await StudentModel.findOne({
      _id,
      status: 'ACTIVE',
    });

    if (!getOneStudentData) {
      throw new ApolloError('Student not found');
    }

    return getOneStudentData.populate('user_id');
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

// *************** MUTATION ***************
async function CreateStudent(_, { student_input }) {
  try {
    ValidateStudentCreateInput(student_input);

    const isEmailAlreadyExists = await UserModel.exists({
      email: student_input.email.trim().toLowerCase(),
      status: 'ACTIVE',
    });

    if (isEmailAlreadyExists) {
      throw new ApolloError('Email already exists');
    }

    const isSchoolExists = await SchoolModel.exists({
      school_id: student_input.school_id,
      status: 'ACTIVE',
    });

    if (isSchoolExists) {
      throw new ApolloError('School dont exists');
    }

    const bcryptPassword = await bcrypt.hash(student_input.password, 10);

    const studentData = {
      first_name: student_input.first_name.trim(),
      last_name: student_input.last_name.trim(),
      civility: student_input.civility,
      address: student_input.address,
      school_id: student_input.school_id,
      date_of_birth: student_input.date_of_birth,
    };

    const createdStudentData = await StudentModel.create(studentData);

    const userData = {
      entity: 'SCHOOL',
      email: student_input.email.trim().toLowerCase(),
      password: bcryptPassword,
      mobile_phone: student_input.mobile_phone,
      role: 'STUDENT',
      ref_id: createdStudentData._id,
    };

    const createdUserData = await UserModel.create(userData);

    await StudentModel.updateOne(
      { _id: createdStudentData._id },
      { user_id: createdUserData._id }
    );

    await SchoolModel.updateOne(
      { _id: student_input.school_id },
      { $push: { student_id: createdStudentData._id } }
    );

    return await StudentModel.findById(createdStudentData._id).populate(
      'user_id'
    );
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

async function UpdateStudent(_, { _id, student_input }) {
  ValidateStudentUpdateInput(student_input);

  // *************** Get student Data
  const currentStudentData = await StudentModel.findOne({
    _id,
    status: 'ACTIVE',
  });

  if (!currentStudentData) {
    throw new ApolloError('Student not found');
  }

  // *************** Check School
  const schoolHistory = [...(currentStudentData.school_history || [])];

  if (student_input.school_id !== currentStudentData.school_id) {
    const newSchoolId = await SchoolModel.findOne({
      _id: student_input.school_id,
      status: 'ACTIVE',
    })
      .select('_id')
      .lean();

    await SchoolModel.updateOne(
      { _id: currentStudentData.school_id },
      { $pull: { students: currentStudentData._id } }
    );

    schoolHistory.push(currentStudentData.school_id);

    await SchoolModel.updateOne(
      { _id: newSchoolId },
      { $push: { students: currentStudentData._id } }
    );
  }

  // *************** check email
  const newEmail = student_input.email.trim().toLowerCase();

  const currentUserData = await UserModel.findById(_id);

  if (newEmail !== currentUserData.email) {
    const isEmailAlreadyExists = await UserModel.exists({
      email: newEmail,
      status: 'ACTIVE',
      _id: { $ne: _id },
    });

    if (isEmailAlreadyExists) {
      throw new ApolloError('New Email Already exists');
    }
  }

  // *************** check password
  const newPassword = student_input.password;
  let bcryptPassword = currentUserData.password;

  const isPasswordSame = await bcrypt.compare(
    newPassword,
    currentUserData.password
  );

  if (!isPasswordSame) {
    bcryptPassword = await bcrypt.hash(newPassword, 10);
  }

  const studentData = {
    first_name: student_input.first_name.trim(),
    last_name: student_input.last_name.trim(),
    civility: student_input.civility,
    address: student_input.address,
    school_id: student_input.school_id,
    school_history: schoolHistory,
    date_of_birth: student_input.date_of_birth,
  };

  const UpdateStudent = await StudentModel.findByIdAndUpdate(
    _id,
    { $set: studentData },
    { new: true }
  );

  const userData = {
    entity: 'SCHOOL',
    email: student_input.email.trim().toLowerCase(),
    password: bcryptPassword,
    mobile_phone: student_input.mobile_phone,
  };

  await UserModel.findByIdAndUpdate(currentStudentData.user_id, {
    $set: userData,
  });

  return UpdateStudent;
}

async function DeleteStudent(_, _id) {
  try {
    const isStudentExists = await StudentModel.exists({
      _id,
      status: 'ACTIVE',
    });

    if (!isStudentExists) {
      throw new ApolloError('Student not found');
    }

    const deleteStudentData = await StudentModel.findByIdAndDelete(
      { _id },
      { status: 'DELETE', deleted_at: new Date() }
    );

    await SchoolModel.updateOne({ $pull: { students: deleteStudentData._id } });

    return _id;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

export default {
  Query: {
    GetAllStudents,
    GetOneStudent,
  },
  Mutation: {
    CreateStudent,
    UpdateStudent,
    DeleteStudent,
  },
};
