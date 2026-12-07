module.exports = {
  preset: '@react-native/jest-preset',
  // node_modules-ийг Jest өгөгдмөлөөр хөрвүүлдэггүй. React Navigation болон
  // react-native-* сангууд ES module (`export ...`) хэлбэрээр ирдэг тул
  // тэдгээрийг Babel-ээр хөрвүүлэхийг зөвшөөрнө.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)/)',
  ],
  setupFiles: ['./jest.setup.js'],
};
