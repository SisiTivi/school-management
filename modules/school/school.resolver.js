// *************** IMPORT LIBRARY ***************
import { ApolloError } from 'apollo-server';

// *************** IMPORT MODULE ***************
import SchoolModel from './school.model.js';

// *************** QUERY ***************
async function GetAllSchools() {
  // *************** Get School Data
  const schoolData = await SchoolModel.find({
    status: 'ACTIVE',
  }).lean();

  return schoolData;
}

async function GetOneSchool(_, { _id }) {
  try {
    // *************** Get School Data
    const getSchoolData = await SchoolModel.findOne({
      _id,
      status: 'ACTIVE',
    }).lean();

    if (!getSchoolData) {
      throw new ApolloError('School not found');
    }

    return getSchoolData;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

// *************** MUTATION ***************
async function CreateSchool(school_input) {
  try {
    // *************** Trim school legal name
    const schoolLegalNameInput = school_input.legal_name.trim();

    // *************** check if legal name already exists
    const isSchoolLegalNameAlreadyExists = await SchoolModel.exists({
      legal_name: { $regex: `^${schoolLegalNameInput}$`, $options: 'i' },
      status: 'ACTIVE',
    });

    if (isSchoolLegalNameAlreadyExists) {
      throw new ApolloError('School legal name already exists');
    }

    // *************** breakdown school input
    const schoolData = {
      legal_name: schoolLegalNameInput,
      commercial_name: school_input.commercial_name.trim(),
      address: school_input.address,
      email: school_input.email.trim().toLowerCase(),
      phone_number: school_input.phone_number,
    };

    // *************** create school
    const createdSchoolData = await SchoolModel.create(schoolData);

    return createdSchoolData;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

async function UpdateSchool(_, { _id, school_input }) {
  try {
    // *************** get school name
    const currentSchoolName = await SchoolModel.findOne({
      _id,
      status: 'ACTIVE',
    })
      .select('legal_name')
      .lean();

    if (!currentSchoolName) {
      throw new ApolloError('School not found');
    }

    // *************** trim school legal name
    const newSchoolLegalName = school_input.legal_name.trim();

    // *************** check if school legal name is different from before
    if (newSchoolLegalName !== currentSchoolName.legal_name) {
      const isSchoolLegalNameAlreadyExists = await SchoolModel.exists({
        legal_name: { $regex: `^${newSchoolLegalName}$`, $options: 'i' },
        status: 'ACTIVE',
      });

      if (isSchoolLegalNameAlreadyExists) {
        throw new ApolloError('School legal name already exists');
      }
    }

    // *************** breakdown school input
    const schoolData = {
      legal_name: school_input.legal_name.trim(),
      commercial_name: school_input.commercial_name,
      address: school_input.address,
      email: school_input.email.trim().toLowerCase(),
      phone_number: school_input.phone_number,
    };

    // *************** update school data
    const updateSchool = await SchoolModel.findByIdAndUpdate(
      _id,
      { $set: schoolData },
      { new: true }
    ).lean();

    return updateSchool;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

async function DeleteSchool(_id) {
  try {
    // *************** delete school
    const deleteSchool = await SchoolModel.findOneAndUpdate(
      {
        _id,
        status: 'ACTIVE',
      },
      { status: 'DELETED', deleted_at: new Date() }
    );

    if (!deleteSchool) {
      throw new ApolloError('School not found');
    }

    return _id;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

export default {
  Query: {
    GetAllSchools,
    GetOneSchool,
  },
  Mutation: {
    CreateSchool,
    UpdateSchool,
    DeleteSchool,
  },
};
