// *************** IMPORT MODULE ***************
import UserResolver from '../modules/user/user.resolver.js';
import StudentResolver from '../modules/student/student.resolver.js';
import SchoolResolver from '../modules/school/school.resolver.js';

// *************** Combine all resolver definitions
const resolvers = [UserResolver, StudentResolver, SchoolResolver];

// *************** EXPORT MODULE ***************
export default resolvers;
