import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DeploymentCenter from './pages/deployment-center';
import CodePreview from './pages/code-preview';
import TemplateLibrary from './pages/template-library';
import ProjectDashboard from './pages/project-dashboard';
import VisualEditor from './pages/visual-editor';
import DatabaseSchemaBuilder from './pages/database-schema-builder';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CodePreview />} />
        <Route path="/deployment-center" element={<DeploymentCenter />} />
        <Route path="/code-preview" element={<CodePreview />} />
        <Route path="/template-library" element={<TemplateLibrary />} />
        <Route path="/project-dashboard" element={<ProjectDashboard />} />
        <Route path="/visual-editor" element={<VisualEditor />} />
        <Route path="/database-schema-builder" element={<DatabaseSchemaBuilder />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
