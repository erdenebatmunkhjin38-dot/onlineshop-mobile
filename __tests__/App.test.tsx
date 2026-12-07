/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  let root: ReactTestRenderer.ReactTestRenderer | undefined;
  // async act: навигацийн хойшлогдсон шинэчлэлтүүд дуустал хүлээнэ
  await ReactTestRenderer.act(async () => {
    root = ReactTestRenderer.create(<App />);
  });
  // Тест дуусахаас өмнө аппыг хаана (дараа нь ажиллах timer үлдээхгүй)
  await ReactTestRenderer.act(async () => {
    root?.unmount();
  });
});
