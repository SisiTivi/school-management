// *************** IMPORT LIBRARY ***************
import express from 'express';

function CreateExpressApp() {
  const app = express();
  return app;
}

// *************** EXPORT MODULE ***************
export default CreateExpressApp;
