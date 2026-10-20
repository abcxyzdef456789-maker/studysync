// frontend/src/context/CurriculumContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchFromApi } from '../api';

const CurriculumContext = createContext();

export function CurriculumProvider({ children }) {
  const [syllabusList, setSyllabusList] = useState([]);
  const [activeSyllabusId, setActiveSyllabusId] = useState('');
  const [activeSyllabus, setActiveSyllabus] = useState(null);
  const [loadingCurriculum, setLoadingCurriculum] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(Date.now());

  const refreshCurriculum = useCallback(async () => {
    try {
      setLoadingCurriculum(true);
      const listData = await fetchFromApi('/syllabus/list');
      if (listData && listData.syllabi) {
        setSyllabusList(listData.syllabi);
        if (listData.activeId) {
          setActiveSyllabusId(listData.activeId);
        }
      }
      const current = await fetchFromApi('/syllabus');
      if (current) {
        setActiveSyllabus(current);
        if (!activeSyllabusId && current.id) {
          setActiveSyllabusId(current.id);
        }
      }
      setLastUpdated(Date.now());
    } catch (err) {
      console.warn('CurriculumContext refresh error:', err);
    } finally {
      setLoadingCurriculum(false);
    }
  }, [activeSyllabusId]);

  useEffect(() => {
    refreshCurriculum();
  }, []);

  const switchSubject = async (sylId) => {
    if (!sylId) return null;
    try {
      setLoadingCurriculum(true);
      const res = await fetchFromApi(`/syllabus/select/${sylId}`, { method: 'POST' });
      if (res && res.syllabus) {
        setActiveSyllabus(res.syllabus);
        setActiveSyllabusId(sylId);
        setLastUpdated(Date.now());
        // Also refresh list to ensure order/status is synchronized
        const listData = await fetchFromApi('/syllabus/list');
        if (listData?.syllabi) setSyllabusList(listData.syllabi);
        return res.syllabus;
      }
    } catch (err) {
      console.error('Failed to switch subject:', err);
    } finally {
      setLoadingCurriculum(false);
    }
    return null;
  };

  const deleteSubject = async (sylId) => {
    try {
      setLoadingCurriculum(true);
      const res = await fetchFromApi(`/syllabus/delete/${sylId}`, { method: 'DELETE' });
      if (res && res.activeId) {
        await switchSubject(res.activeId);
      }
      await refreshCurriculum();
      return true;
    } catch (err) {
      console.error('Failed to delete syllabus:', err);
      return false;
    } finally {
      setLoadingCurriculum(false);
    }
  };

  const extractSyllabus = async (formData) => {
    try {
      setLoadingCurriculum(true);
      const res = await fetch('/api/syllabus/extract', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data && data.syllabus) {
        setActiveSyllabus(data.syllabus);
        setActiveSyllabusId(data.activeId || data.syllabus.id);
        setLastUpdated(Date.now());
        await refreshCurriculum();
        return data.syllabus;
      }
    } catch (err) {
      console.error('Failed to extract syllabus:', err);
      throw err;
    } finally {
      setLoadingCurriculum(false);
    }
  };

  const addCustomSubject = async (syllabusData) => {
    try {
      setLoadingCurriculum(true);
      const res = await fetchFromApi('/syllabus/custom', {
        method: 'POST',
        body: JSON.stringify(syllabusData)
      });
      if (res && res.syllabus) {
        setActiveSyllabus(res.syllabus);
        setActiveSyllabusId(res.activeId || res.syllabus.id);
        setLastUpdated(Date.now());
        await refreshCurriculum();
        return res.syllabus;
      }
    } catch (err) {
      console.error('Failed to add custom syllabus:', err);
      throw err;
    } finally {
      setLoadingCurriculum(false);
    }
  };

  const [datasetCatalog, setDatasetCatalog] = useState([]);
  const [datasetLoading, setDatasetLoading] = useState(false);
  const [datasetMetadata, setDatasetMetadata] = useState(null);

  const fetchDatasetCatalog = useCallback(async (query = '', category = '', semester = '') => {
    try {
      setDatasetLoading(true);
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (category && category !== 'all') params.append('category', category);
      if (semester && semester !== 'all') params.append('semester', semester);

      const res = await fetchFromApi(`/syllabus/dataset/catalog?${params.toString()}`);
      if (res && res.courses) {
        setDatasetCatalog(res.courses);
        setDatasetMetadata({
          total: res.total,
          dataset: res.dataset
        });
        return res.courses;
      }
    } catch (err) {
      console.error('Failed to fetch dataset catalog:', err);
    } finally {
      setDatasetLoading(false);
    }
    return [];
  }, []);

  const importFromDataset = async (courseId) => {
    if (!courseId) return null;
    try {
      setLoadingCurriculum(true);
      const res = await fetchFromApi(`/syllabus/dataset/import/${courseId}`, {
        method: 'POST'
      });
      if (res && res.syllabus) {
        setActiveSyllabus(res.syllabus);
        setActiveSyllabusId(res.activeId || res.syllabus.id);
        setLastUpdated(Date.now());
        await refreshCurriculum();
        return res.syllabus;
      }
    } catch (err) {
      console.error('Failed to import course from dataset:', err);
      throw err;
    } finally {
      setLoadingCurriculum(false);
    }
    return null;
  };

  const loadDatasetDemoSuite = async () => {
    try {
      setLoadingCurriculum(true);
      const res = await fetchFromApi('/syllabus/dataset/load-demo', {
        method: 'POST'
      });
      if (res) {
        if (res.activeSyllabus) {
          setActiveSyllabus(res.activeSyllabus);
          setActiveSyllabusId(res.activeId);
        }
        setLastUpdated(Date.now());
        await refreshCurriculum();
        return res;
      }
    } catch (err) {
      console.error('Failed to load dataset demo suite:', err);
      throw err;
    } finally {
      setLoadingCurriculum(false);
    }
    return null;
  };

  const getDatasetCourseDetails = async (courseId) => {
    if (!courseId) return null;
    try {
      return await fetchFromApi(`/syllabus/dataset/course/${courseId}`);
    } catch (err) {
      console.error('Failed to get dataset course details:', err);
      return null;
    }
  };

  return (
    <CurriculumContext.Provider
      value={{
        syllabusList,
        activeSyllabusId,
        activeSyllabus,
        loadingCurriculum,
        lastUpdated,
        datasetCatalog,
        datasetLoading,
        datasetMetadata,
        fetchDatasetCatalog,
        importFromDataset,
        loadDatasetDemoSuite,
        getDatasetCourseDetails,
        switchSubject,
        deleteSubject,
        extractSyllabus,
        addCustomSubject,
        refreshCurriculum
      }}
    >
      {children}
    </CurriculumContext.Provider>
  );
}

export function useCurriculum() {
  const context = useContext(CurriculumContext);
  if (!context) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return context;
}
