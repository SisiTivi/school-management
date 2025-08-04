// *************** IMPORT LIBRARY ***************
import { ApolloError } from 'apollo-server';

function ValidateStudentCreateInput(student_input) {
  try {
    // *************** validate first name
    if (
      !student_input.first_name ||
      typeof student_input.first_name !== 'string'
    ) {
      throw new ApolloError('first name not valid');
    }

    // *************** validate last name
    if (
      !student_input.last_name ||
      typeof student_input.last_name !== 'string'
    ) {
      throw new ApolloError('last name not valid');
    }

    // *************** validate civility
    const civilityEnum = ['MR', 'MRS'];
    if (
      !student_input.civility ||
      !civilityEnum.includes(student_input.civility)
    ) {
      throw new ApolloError(
        `Civility must be one of ${civilityEnum.join(', ')}`
      );
    }

    // *************** validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!student_input.email || !emailRegex.test(student_input.email)) {
      throw new ApolloError('A valid email is required.');
    }

    // *************** Validate mobile phone
    if (
      !student_input.mobile_phone ||
      student_input.mobile_phone.length > 12 ||
      typeof student_input.mobile_phone !== 'string'
    ) {
      throw new ApolloError('Mobile phone not valid');
    }

    if (
      !Array.isArray(student_input.address) ||
      !student_input.address.length
    ) {
      throw new ApolloError('Address must be a non-empty array');
    }

    // *************** validate each address array
    student_input.address.forEach((addr, index) => {
      if (typeof addr.street !== 'string' || addr.street.trim() === '') {
        throw new ApolloError(`Street at index ${index} not valid`);
      }
      if (typeof addr.city !== 'string' || addr.city.trim() === '') {
        throw new ApolloError(`City at index ${index} not valid`);
      }
      if (typeof addr.province !== 'string' || addr.province.trim() === '') {
        throw new ApolloError(`Province at index ${index} not valid`);
      }
      if (
        typeof addr.postal_code !== 'string' ||
        addr.postal_code.trim() === ''
      ) {
        throw new ApolloError(`Postal Code at index ${index} not valid`);
      }
    });
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

function ValidateStudentUpdateInput(student_input) {
  try {
    // *************** validate first name
    if (student_input.first_name !== undefined) {
      if (typeof student_input.first_name !== 'string') {
        throw new ApolloError('first name not valid');
      }
    }

    // *************** validate last name
    if (student_input.last_name !== undefined) {
      if (typeof student_input.last_name !== 'string') {
        throw new ApolloError('last name not valid');
      }
    }

    // *************** validate civility
    const civilityEnum = ['MR', 'MRS'];
    if (student_input.civility !== undefined) {
      if (!civilityEnum.includes(student_input.civility)) {
        throw new ApolloError(
          `Civility must be one of ${civilityEnum.join(', ')}`
        );
      }
    }

    // *************** validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (student_input.email !== undefined) {
      if (!emailRegex.test(student_input.email)) {
        throw new ApolloError('A valid email is required.');
      }
    }

    // *************** Validate mobile phone
    if (student_input.mobile_phone !== undefined) {
      if (
        student_input.mobile_phone.length > 12 ||
        typeof student_input.mobile_phone !== 'string'
      ) {
        throw new ApolloError('Mobile phone not valid');
      }
    }

    // *************** Validate address
    if (student_input.address !== undefined) {
      student_input.address.forEach((addr, index) => {
        if (typeof addr.street !== 'string' || addr.street.trim() === '') {
          throw new ApolloError(`Street at index ${index} not valid`);
        }
        if (typeof addr.city !== 'string' || addr.city.trim() === '') {
          throw new ApolloError(`City at index ${index} not valid`);
        }
        if (typeof addr.province !== 'string' || addr.province.trim() === '') {
          throw new ApolloError(`Province at index ${index} not valid`);
        }
        if (
          typeof addr.postal_code !== 'string' ||
          addr.postal_code.trim() === ''
        ) {
          throw new ApolloError(`Postal Code at index ${index} not valid`);
        }
      });
    }
  } catch (error) {
    throw new ApolloError(error.message);
  }
}

export default { ValidateStudentCreateInput, ValidateStudentUpdateInput };
