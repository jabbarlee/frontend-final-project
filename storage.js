const MIXMIST_STORAGE_KEY = "mixmist:scentSessions";

function readSessions() {
  try {
    return JSON.parse(localStorage.getItem(MIXMIST_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeSessions(sessions) {
  localStorage.setItem(MIXMIST_STORAGE_KEY, JSON.stringify(sessions));
}

function createSession() {
  const id = `mm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const sessions = readSessions();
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
  return readSessions()[id] || null;
}

function saveSession(session) {
  const sessions = readSessions();
  sessions[session.id] = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  writeSessions(sessions);
  return sessions[session.id];
}

function getAllSessions() {
  return readSessions();
}

window.MixMistScentStorage = {
  createSession,
  getSession,
  saveSession,
  getAllSessions,
};
