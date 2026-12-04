import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialCmsData } from '../../server/initialData';

const CmsContext = createContext(null);

export const CmsProvider = ({ children }) => {
  const [cmsData, setCmsData] = useState({
    slides: initialCmsData.slides.filter((s) => s.isActive !== false),
    prospectuses: initialCmsData.prospectuses,
    notices: initialCmsData.notices.filter((n) => n.status === 'published'),
    studentNotices: (initialCmsData.studentNotices || []).filter((n) => n.status === 'published'),
    gallery: initialCmsData.gallery,
    loaded: false
  });

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/public/cms');
      if (!res.ok) return;
      const data = await res.json();
      setCmsData({
        slides: Array.isArray(data.slides) ? data.slides : initialCmsData.slides,
        prospectuses: Array.isArray(data.prospectuses) ? data.prospectuses : initialCmsData.prospectuses,
        notices: Array.isArray(data.notices) ? data.notices : initialCmsData.notices,
        studentNotices: Array.isArray(data.studentNotices)
          ? data.studentNotices
          : initialCmsData.studentNotices || [],
        gallery: Array.isArray(data.gallery) ? data.gallery : initialCmsData.gallery,
        loaded: true
      });
    } catch (err) {
      console.warn('Using initial CMS fallback data:', err.message);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  return (
    <CmsContext.Provider value={{ ...cmsData, refreshCms }}>
      {children}
    </CmsContext.Provider>
  );
};

export const useCms = () => {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    return {
      slides: initialCmsData.slides,
      prospectuses: initialCmsData.prospectuses,
      notices: initialCmsData.notices,
      studentNotices: initialCmsData.studentNotices || [],
      gallery: initialCmsData.gallery,
      loaded: false,
      refreshCms: () => {}
    };
  }
  return ctx;
};
