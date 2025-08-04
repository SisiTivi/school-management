// *************** IMPORT LIBRARY ***************
import gql from 'graphql-tag';

// *************** User Type
const userTypeDefs = gql`
  type User {
    _id: ID!
    entity: EntityUserEnum!
    email: String!
    password: String!
    mobile_phone: String!
    role: RoleUserEnum!
    status: UserStatusEnum!
    date_of_birth: Date!
    ref_id: ID!
    created_at: Date
    updated_at: Date
    deleted_at: Date
  }

  enum RoleUserEnum {
    STUDENT
    TEACHER
  }

  enum EntityUserEnum {
    SCHOOL
    ACADEMIC
  }

  enum UserStatusEnum {
    ACTIVE
    DELETED
  }

  input UserInput {
    entity: EntityUserEnum!
    email: String!
    password: String!
    mobile_phone: String!
    role: RoleUserEnum!
  }

  extend type Query {
    GetAllUsers: [User]
    GetOneUser(_id: ID!): User
  }

  extend type Mutation {
    UpdateUser(_id: ID!, user_input: UserInput!): User
    DeleteUser(_id: ID!): ID
  }
`;

// *************** EXPORT MODULE ***************
export default userTypeDefs;
