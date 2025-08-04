// *************** IMPORT MODULE ***************
import { ApolloError } from 'apollo-server';
import UserModel from './user.model.js';

// *************** QUERY ***************
async function GetAllUsers() {
  try {
    const userData = await UserModel.find({ status: 'ACTIVE' }).lean();

    return userData;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

async function GetOneUser(_, { _id }) {
  try {
    const userData = await UserModel.findOne({
      _id,
      status: 'ACTIVE',
    }).lean();

    return userData;
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

export default {
  Query: {
    GetAllUsers,
    GetOneUser,
  },
};
