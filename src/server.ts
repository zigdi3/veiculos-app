import { App } from './app';

const PORT = process.env.PORT || 3000;

App()
  .then(app => {
    app.listen(PORT, () => {
      console.log(`Running server on http://localhost:${PORT}`);
    });
  })
  .catch(error => {
    console.error('Server could not start. /n Error:', error);
    process.exit(1);
  });