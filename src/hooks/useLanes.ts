import { useState, useEffect, useCallback } from 'react';
import type { Lane } from '../types';



const STORAGE_KEY = 'reddit-lanes-v1';

function loadFromStorage(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : ['programming', 'javascript'];
  } catch {
    return ['programming', 'javascript'];
  }
}

function saveToStorage(lanes: Lane[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lanes.map((l) => l.name)));
  } catch {
  
  }
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useLanes() {
  const [lanes, setLanes] = useState<Lane[]>([]);

  useEffect(() => {
    const names = loadFromStorage();
    setLanes(names.map((name) => ({ id: makeId(), name })));
  }, []);


  const addLane = async (rawName: string) => {
    const name = rawName.trim().replace(/^r\//i, '');
  
    if (!name) throw new Error('Please enter a subreddit name.');
  
    if (lanes.find((l) => l.name === name)) {
      throw new Error(`r/${name} is already added.`);
    }
  
    const newLane = { id: Date.now().toString(), name };
    const updated = [...lanes, newLane];
  
    setLanes(updated);
    saveToStorage(updated);
  };

  

  const removeLane = useCallback((id: string) => {
    setLanes((prev) => {
      const next = prev.filter((l) => l.id !== id);
      saveToStorage(next);
      return next;
    });
  }, []);

  return { lanes, addLane, removeLane };
}
