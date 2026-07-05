// Local development entry point. Netlify deployment uses the same Express
// app (see server/app.js) through netlify/functions/api.js instead.
import app from './app.js';

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
