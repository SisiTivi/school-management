// *************** IMPORT MODULE ***************
import config from './core/config.js';
const { PORT } = config;

// *************** IMPORT UTILITIES ***************
import CreateExpressApp from './core/express.js';
import CreateApolloServer from './core/apollo.js';
import ConnectToMongoDB from './core/database.js';

async function InitializeServer() {
  try {
    // *************** Create Express app instance
    const app = CreateExpressApp();

    // *************** Create Apollo Server instance
    const server = CreateApolloServer();

    // *************** Connect to Mongo DB
    await ConnectToMongoDB();

    // *************** Apply Apollo middleware to Express app
    await server.start();
    server.applyMiddleware({ app, path: '/graphql' });

    // *************** Health check route for basic server status
    app.get('/', (req, res) => res.send('Server is running'));

    // *************** Start Express server and listen on PORT
    app.listen(PORT, () => {
      console.log('Server running');
    });
  } catch (error) {
    // *************** Handle and log any errors during initialization
    console.error('Error starting server:', error);
  }
}

// *************** calling function to Initialize the server
InitializeServer();
