import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { EXAM_SEO_PAGES } from '../data/examPresets';
import Home from './Home';

export default function ExamSpecificPage({ forcedSlug = null }) {
  const { examSlug } = useParams();
  const slug = forcedSlug || examSlug;
  const seoConfig = EXAM_SEO_PAGES[slug];

  if (!seoConfig) {
    return <Navigate to="/" replace />;
  }

  return <Home defaultPresetId={seoConfig.presetId} customSeo={seoConfig} />;
}