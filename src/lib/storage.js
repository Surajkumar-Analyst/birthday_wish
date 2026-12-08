import { DEFAULT_CONFIG, cloneConfig, mergeConfig } from './defaults.js';
import { readHashConfig } from './share.js';

const CONFIG_KEY = 'birthday-surprise-config-v1';
const SOUND_KEY = 'birthday-surprise-sound';
const OPENED_KEY = 'birthday-surprise-opened-v1';

export function isEditMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('edit') === 'true' || params.get('edit') === '1';
  } catch {
    return false;
  }
}

export function getStoredConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (error) {
    console.error('Could not read saved config', error);
    return null;
  }
}

export function saveStoredConfig(config) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    return true;
  } catch (error) {
    console.error('Could not save config', error);
    return false;
  }
}

export function clearStoredConfig() {
  try {
    localStorage.removeItem(CONFIG_KEY);
    localStorage.removeItem(OPENED_KEY);
  } catch (error) {
    console.error(error);
  }
}

export function loadInitialConfig() {
  const fromHash = readHashConfig();
  if (fromHash) {
    const merged = mergeConfig(DEFAULT_CONFIG, fromHash);
    saveStoredConfig(merged);
    return merged;
  }
  const stored = getStoredConfig();
  if (stored) return mergeConfig(DEFAULT_CONFIG, stored);
  return cloneConfig(DEFAULT_CONFIG);
}

export function hasStoredConfig() {
  try {
    return Boolean(localStorage.getItem(CONFIG_KEY));
  } catch {
    return false;
  }
}

export function getSoundPreference() {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled) {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    /* ignore */
  }
}

export function getOpenedState() {
  try {
    const raw = localStorage.getItem(OPENED_KEY);
    if (!raw) return { 1: false, 2: false, 3: false };
    const parsed = JSON.parse(raw);
    return { 1: Boolean(parsed?.[1]), 2: Boolean(parsed?.[2]), 3: Boolean(parsed?.[3]) };
  } catch {
    return { 1: false, 2: false, 3: false };
  }
}

export function saveOpenedState(opened) {
  try {
    localStorage.setItem(OPENED_KEY, JSON.stringify(opened));
  } catch {
    /* ignore */
  }
}

export function clearOpenedState() {
  try {
    localStorage.removeItem(OPENED_KEY);
  } catch {
    /* ignore */
  }
}
