import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function renderRoute(urlPath: string): string {
  return renderToString(<App initialPath={urlPath} />);
}
