import { useContext } from 'react';
import { StudySphereContext } from '../context/StudySphereContext';

export function useStudySphere() {
  const ctx = useContext(StudySphereContext);
  if (!ctx) {
    throw new Error('useStudySphere must be used inside StudySphereProvider');
  }
  return ctx;
}
