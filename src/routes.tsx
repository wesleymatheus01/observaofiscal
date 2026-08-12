import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';
import SobrePage from './pages/sobre';
import RankingPage from './pages/ranking';
import PainelPage from './pages/painel';
import RelatoriosPage from './pages/relatorios';
import ContatoPage from './pages/contato';
import CodigoPage from './pages/codigo';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/sobre',
    element: <SobrePage />,
  },
  {
    path: '/ranking',
    element: <RankingPage />,
  },
  {
    path: '/painel',
    element: <PainelPage />,
  },
  {
    path: '/relatorios',
    element: <RelatoriosPage />,
  },
  {
    path: '/contato',
    element: <ContatoPage />,
  },
  {
    path: '/codigo',
    element: <CodigoPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/sobre' | '/ranking' | '/painel' | '/relatorios' | '/contato' | '/codigo';

export type Params = Record<string, string | undefined>;
