// *************** IMPORT LIBRARY ***************
import gql from 'graphql-tag';

// *************** Student Type
const studentTypeDefs = gql`
  type Student {
    _id: ID!
    user_id: User
    first_name: String!
    last_name: String!
    civility: CivilityEnum!
    address: [StudentAddress]!
    school_id: School!
    school_history: [School]!
    status: StudentStatusEnum
    created_at: Date
    updated_at: Date
    deleted_at: Date
  }

  type StudentAddress {
    street: String!
    city: String!
    province: String!
    postal_code: String!
  }

  enum StudentStatusEnum {
    ACTIVE
    DELETED
  }

  input StudentAddressInput {
    street: String!
    city: String!
    province: String!
    postal_code: String!
  }

  input StudentCreateInput {
    first_name: String!
    last_name: String!
    civility: CivilityEnum!
    email: String!
    password: String!
    mobile_phone: String!
    date_of_birth: Date!
    address: [StudentAddressInput]!
    school_id: ID!
  }

  input StudentUpdateInput {
    first_name: String
    last_name: String
    civility: CivilityEnum
    email: String
    password: String
    mobile_phone: String
    date_of_birth: Date
    address: [StudentAddressInput]
    school_id: ID
  }

  extend type Query {
    GetAllStudents: [Student]
    GetOneStudent(_id: ID!): Student
  }

  extend type Mutation {
    CreateStudent(student_input: StudentCreateInput!): Student
    UpdateStudent(_id: ID!, student_input: StudentUpdateInput!): Student
    DeleteStudent(_id: ID!): ID
  }
`;

// *************** EXPORT MODULE ***************
export default studentTypeDefs;
