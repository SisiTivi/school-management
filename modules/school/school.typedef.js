// *************** IMPORT LIBRARY ***************
import gql from 'graphql-tag';

// *************** Student Type
const schoolTypedefs = gql`
  type School {
    _id: ID!
    legal_name: String!
    commercial_name: String!
    address: [SchoolAddress]
    email: String!
    phone_number: String!
    student_id: [Student]

    status: SchoolStatusEnum
  }

  type SchoolAddress {
    street: String!
    city: String!
    province: String!
    postal_code: String!
  }

  enum SchoolStatusEnum {
    ACTIVE
    DELETED
  }

  input SchoolAddressInput {
    street: String!
    city: String!
    province: String!
    postal_code: String!
  }

  input SchoolInput {
    legal_name: String!
    commercial_name: String!
    address: [SchoolAddressInput]
    email: String!
    phone_number: String!
  }

  extend type Query {
    GetAllSchools: [School]
    GetOneSchool(_id: ID!): School
  }

  extend type Mutation {
    CreateSchool(school_input: SchoolInput!): School
    UpdateSchool(_id: ID!, school_input: SchoolInput!): School
    DeleteSchool(_id: ID!): ID
  }
`;

// *************** EXPORT MODULE ***************
export default schoolTypedefs;
