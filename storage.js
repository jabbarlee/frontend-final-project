const MIXMIST_STORAGE_KEY = "mixmist:scentSessions";
const memorySessions = {};

function canUseLocalStorage() {
  try {
    const testKey = "__mixmist_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function readSessions() {
  try {
    return JSON.parse(localStorage.getItem(MIXMIST_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeSessions(sessions) {
  if (canUseLocalStorage()) {
    localStorage.setItem(MIXMIST_STORAGE_KEY, JSON.stringify(sessions));
    return;
  }

  Object.keys(memorySessions).forEach((key) => delete memorySessions[key]);
  Object.assign(memorySessions, sessions);
}

function getStoredSessions() {
  return canUseLocalStorage() ? readSessions() : memorySessions;
}

function createSession() {
  const id = `mm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const sessions = getStoredSessions();
  sessions[id] = {
    id,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    currentStep: 0,
    answers: {},
  };
  writeSessions(sessions);
  return sessions[id];
}

function getSession(id) {
  return getStoredSessions()[id] || null;
}

function saveSession(session) {
  const sessions = getStoredSessions();
  sessions[session.id] = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  writeSessions(sessions);
  return sessions[session.id];
}

function getAllSessions() {
  return getStoredSessions();
}

window.MixMistScentStorage = {
  createSession,
  getSession,
  saveSession,
  getAllSessions,
};
