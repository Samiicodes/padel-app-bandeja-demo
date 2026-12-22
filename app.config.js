// Takes everything from app.json and adds one thing.
//
// On GitHub Pages the demo does not live at the top of a web address. It lives in a sub-folder,
// https://<your-github-name>.github.io/<project-name>/, so the build has to be told that
// sub-folder (EXPO_BASE_URL). When it isn't set, as when you run the app on your own computer,
// nothing changes.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
