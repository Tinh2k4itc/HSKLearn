import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { AppLayout } from './components/AppLayout';
import { RoadmapPage } from './pages/RoadmapPage';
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
            <Route path="/" element={<RoadmapPage />} />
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
