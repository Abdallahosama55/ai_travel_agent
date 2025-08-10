import "./App.css";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/home/HomePage";
import Home2Page from "./pages/home/Home2Page";
import AddContentPage from "./pages/add-content/AddContentPage";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import DataProvider from "./services/DataContext";
import ExploreDestinationsPage from "./pages/explore/ExploreDestinationsPage";
import CategoryPage from "./pages/category/CategoryPage";
import LandingPage from "./pages/landing/LandingPage";
import { useEffect } from "react";
import i18n, { getLanguageFromPath } from "./i18n";
import Contact from "./components/contact/Contact.JSX";

// Language redirect component
const LanguageRedirect = ({ to }) => {
  const currentLang = i18n.language || "en";
  return <Navigate to={`/${currentLang}${to}`} replace />;
};

// Default language redirect
const DefaultLanguageRoute = ({ element }) => {
  const currentLang = getLanguageFromPath();
  useEffect(() => {
    // Set language based on URL if it's different
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang]);
  return element;
};

function App() {
  return (
    <DataProvider>
      <Routes>
        {/* Default routes - redirect to language prefixed routes */}
        <Route path="/" element={<LanguageRedirect to="/" />} />
        <Route path="/home-2" element={<LanguageRedirect to="/home-2" />} />
        <Route
          path="/add-content"
          element={<LanguageRedirect to="/add-content" />}
        />
        <Route path="/explore" element={<LanguageRedirect to="/explore" />} />
        <Route
          path="/categories/:category"
          element={
            <LanguageRedirect
              to={`/categories/${window.location.pathname.split("/").pop()}`}
            />
          }
        />
        <Route
          path="/article/:id"
          element={
            <LanguageRedirect
              to={`/article/${window.location.pathname.split("/").pop()}`}
            />
          }
        />
        <Route
          path="/landing-page"
          element={<LanguageRedirect to="/landing-page" />}
        />
    <Route
  path="/en/contact"
  element={
    <DefaultLanguageRoute
      path="/en/contact"
      element={
        <Layout>
          <Contact />
        </Layout>
      }
    />
  }
/>

   <Route
  path="/contact"
  element={
    <DefaultLanguageRoute
      path="/contact"
      element={
        <Layout>
          <Contact />
        </Layout>
      }
    />
  }
/>

<Route
  path="/ar/contact"
  element={
    <DefaultLanguageRoute
      path="/ar/contact"
      element={
        <Layout>
          <Contact />
        </Layout>
      }
    />
  }
/>


        {/* Language prefixed routes - English */}
        <Route
          path="/en"
          element={
            <DefaultLanguageRoute
              path="/en"
              element={
                <Layout>
                  <LandingPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/home-2"
          element={
            <DefaultLanguageRoute
              path="/en/home-2"
              element={
                <Layout hide={{ navbar: true, adsHeader: true, footer: true }}>
                  <Home2Page />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/add-content"
          element={
            <DefaultLanguageRoute
              path="/en/add-content"
              element={
                <Layout>
                  <AddContentPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/explore"
          element={
            <DefaultLanguageRoute
              path="/en/explore"
              element={
                <Layout>
                  <ExploreDestinationsPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/categories/:category"
          element={
            <DefaultLanguageRoute
              path="/en/categories"
              element={
                <Layout>
                  <CategoryPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/article/:id"
          element={
            <DefaultLanguageRoute
              path="/en/article"
              element={
                <Layout hide={{ navbar: true, adsHeader: true, footer: true }}>
                  <Home2Page />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/en/landing-page"
          element={
            <DefaultLanguageRoute
              path="/en/landing-page"
              element={
                <Layout>
                  <LandingPage />
                </Layout>
              }
            />
          }
        />

        {/* Language prefixed routes - Arabic */}
        <Route
          path="/ar"
          element={
            <DefaultLanguageRoute
              path="/ar"
              element={
                <Layout>
                  <LandingPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/home-2"
          element={
            <DefaultLanguageRoute
              path="/ar/home-2"
              element={
                <Layout hide={{ navbar: true, adsHeader: true, footer: true }}>
                  <Home2Page />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/add-content"
          element={
            <DefaultLanguageRoute
              path="/ar/add-content"
              element={
                <Layout>
                  <AddContentPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/explore"
          element={
            <DefaultLanguageRoute
              path="/ar/explore"
              element={
                <Layout>
                  <ExploreDestinationsPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/categories/:category"
          element={
            <DefaultLanguageRoute
              path="/ar/categories"
              element={
                <Layout>
                  <CategoryPage />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/article/:id"
          element={
            <DefaultLanguageRoute
              path="/ar/article"
              element={
                <Layout hide={{ navbar: true, adsHeader: true, footer: true }}>
                  <Home2Page />
                </Layout>
              }
            />
          }
        />
        <Route
          path="/ar/landing-page"
          element={
            <DefaultLanguageRoute
              path="/ar/landing-page"
              element={
                <Layout>
                  <LandingPage />
                </Layout>
              }
            />
          }
        />
      </Routes>
    </DataProvider>
  );
}

export default App;
