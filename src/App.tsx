import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { AppLayout } from './components/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CourseBookPage } from './pages/CourseBookPage';
import { LessonStudioPage } from './pages/LessonStudioPage';
import { VocabularyVaultPage } from './pages/VocabularyVaultPage';
import { GrammarHubPage } from './pages/GrammarHubPage';
import { PracticeHubPage } from './pages/PracticeHubPage';
import { FoundationPage } from './pages/FoundationPage';

export const App: React.FC = () => {
  return (
    <LearningProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/courses/:courseSlug" element={<CourseBookPage />} />
            <Route path="/lesson/:lessonId" element={<LessonStudioPage />} />
            <Route path="/vocabulary" element={<VocabularyVaultPage />} />
            <Route path="/grammar" element={<GrammarHubPage />} />
            <Route path="/practice" element={<PracticeHubPage />} />
            <Route path="/foundation" element={<FoundationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LearningProvider>
  );
};

export default App;
