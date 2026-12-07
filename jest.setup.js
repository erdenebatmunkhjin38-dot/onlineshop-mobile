/* global jest */
// Тестийн орчинд жинхэнэ утас байхгүй тул native модулийг хуурамчаар (mock) орлуулна.

// react-native-safe-area-context: дэлгэцийн ирмэгийн зай (notch, status bar)
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);
