// *************** IMPORT LIBRARY ***************
import gql from 'graphql-tag';

// *************** IMPORT MODULE ***************
import UserTypeDef from '../modules/user/user.typedef.js';
import StudentTypeDefs from '../modules/student/student.typedef.js';
import SchoolTypedefs from '../modules/school/school.typedef.js';

// *************** Define global helper type definitions
const baseTypeDefs = gql`
  scalar Date

  type Query {
    _empty: String
  }
  type Mutation {
    _empty: String
  }

  enum CivilityEnum {
    MR
    MRS
  }
`;

// *************** Combine all type definitions
const typeDefs = [UserTypeDef, StudentTypeDefs, SchoolTypedefs, baseTypeDefs];

// *************** EXPORT MODULE ***************
export default typeDefs;
