import React, { Suspense, lazy } from 'react';
import "./App.css";
import AppLayout from './Components/Layout/AppLayout';
import ErrorPages from './pages/ErrorPages';
import Loader from './Components/UI/Loader';
import GlobalErrorFallback from './Components/UI/GlobalErrorFallback';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from 'react-error-boundary';
import { Toaster } from 'react-hot-toast';

// Lazy loaded components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Country = lazy(() => import('./pages/Country'));
const Facts = lazy(() => import('./pages/Facts'));
const Contact = lazy(() => import('./pages/Contact'));
const CountryDetails = lazy(() => import('./Components/Layout/CountryDetails'));

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 10, // 10 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      refetchOnWindowFocus: false,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPages />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<Loader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<Loader />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "country",
        element: (
          <Suspense fallback={<div className="loader-section"><Loader /></div>}>
            <Country />
          </Suspense>
        ),
      },
      {
        path: "facts",
        element: (
          <Suspense fallback={<Loader />}>
            <Facts />
          </Suspense>
        ),
      },
      {
        path: "country/:id",
        element: (
          <Suspense fallback={<div className="loader-section"><Loader /></div>}>
            <CountryDetails />
          </Suspense>
        ),
      },
      {
        path: "contact",
        element: (
          <Suspense fallback={<Loader />}>
            <Contact />
          </Suspense>
        ),
      },
    ]
  },
]);

const App = () => {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary FallbackComponent={GlobalErrorFallback}>
          <Toaster 
            position="top-right" 
            toastOptions={{
              style: {
                background: '#333',
                color: '#fff',
                fontSize: '1.4rem'
              }
            }} 
          />
          <RouterProvider router={router} />
        </ErrorBoundary>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;