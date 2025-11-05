import React from 'react';
import { Routes, Route } from 'react-router-dom';
import {HomePage} from '../components/page/home';
import {About} from '../components/page/about';
import { MusicGroupsPage} from '../components/page/music-groups';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/music-groups" element={<MusicGroupsPage />} />
    </Routes>
  );
}
