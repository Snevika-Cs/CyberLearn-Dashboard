(function (global) {
  'use strict';

  const STORAGE_KEY = 'cyberlearn_progress_v1';
  const THEME_KEY = 'cyberlearn_theme_v1';

  const DEFAULT_PROFILE_DATA = {
    learnerName: 'Defender',
    role: 'Beginner Defender',
    completedLessons: {},
    knowledgeChecks: {},
    quizScores: {},
    lastVisited: {
      moduleId: 'networking-fundamentals',
      lessonId: 'net-1',
      timestamp: null
    }
  };

  const DEFAULT_STATE = {
    learnerName: 'Defender',
    role: 'Beginner Defender',
    completedLessons: {},
    knowledgeChecks: {},
    quizScores: {},
    lastVisited: {
      moduleId: 'networking-fundamentals',
      lessonId: 'net-1',
      timestamp: null
    },
    auth: {
      isSignedIn: false,
      username: null,
      signedInAt: null
    },
    profiles: {}
  };

  function safeClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolved === 'light' ? '#f8fafc' : '#060913');
    }
    return resolved;
  }

  function loadTheme() {
    try {
      const saved = global.localStorage.getItem(THEME_KEY);
      return applyTheme(saved === 'light' ? 'light' : 'dark');
    } catch (_) {
      return applyTheme('dark');
    }
  }

  let currentTheme = loadTheme();

  function sanitizeProfileData(raw) {
    return {
      learnerName: typeof raw.learnerName === 'string' && raw.learnerName.trim()
        ? raw.learnerName.trim().slice(0, 32)
        : DEFAULT_PROFILE_DATA.learnerName,
      role: typeof raw.role === 'string' && raw.role.trim()
        ? raw.role.trim().slice(0, 40)
        : DEFAULT_PROFILE_DATA.role,
      completedLessons: raw.completedLessons && typeof raw.completedLessons === 'object'
        ? raw.completedLessons
        : {},
      knowledgeChecks: raw.knowledgeChecks && typeof raw.knowledgeChecks === 'object'
        ? raw.knowledgeChecks
        : {},
      quizScores: raw.quizScores && typeof raw.quizScores === 'object'
        ? raw.quizScores
        : {},
      lastVisited: raw.lastVisited && raw.lastVisited.moduleId
        ? raw.lastVisited
        : safeClone(DEFAULT_PROFILE_DATA.lastVisited)
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return safeClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const base = sanitizeProfileData(parsed);
      return {
        ...base,
        auth: parsed.auth && typeof parsed.auth === 'object' && parsed.auth.isSignedIn && parsed.auth.username
          ? {
              isSignedIn: true,
              username: String(parsed.auth.username).slice(0, 24),
              signedInAt: parsed.auth.signedInAt || new Date().toISOString()
            }
          : safeClone(DEFAULT_STATE.auth),
        profiles: parsed.profiles && typeof parsed.profiles === 'object'
          ? parsed.profiles
          : {}
      };
    } catch (_) {
      return safeClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  const listeners = new Set();

  function syncActiveProfileSnapshot() {
    if (state.auth && state.auth.isSignedIn && state.auth.username) {
      const key = state.auth.username.toLowerCase();
      state.profiles[key] = safeClone({
        username: state.auth.username,
        learnerName: state.learnerName,
        role: state.role,
        completedLessons: state.completedLessons,
        knowledgeChecks: state.knowledgeChecks,
        quizScores: state.quizScores,
        lastVisited: state.lastVisited
      });
    }
  }

  function persist() {
    syncActiveProfileSnapshot();
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota/storage errors in restricted contexts
    }
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (_) {}
    });
  }

  function lessonKey(moduleId, lessonId) {
    return `${moduleId}:${lessonId}`;
  }

  const Store = {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    getState() {
      return state;
    },

    getTheme() {
      return currentTheme;
    },

    setTheme(theme) {
      currentTheme = applyTheme(theme);
      try {
        global.localStorage.setItem(THEME_KEY, currentTheme);
      } catch (_) {}
      listeners.forEach((fn) => {
        try {
          fn(state);
        } catch (_) {}
      });
      return currentTheme;
    },

    toggleTheme() {
      return this.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    },

    signIn(usernameRaw, displayNameRaw, roleRaw) {
      const cleanUser = String(usernameRaw || '')
        .trim()
        .replace(/[^a-zA-Z0-9_.-]/g, '')
        .slice(0, 24);
      if (!cleanUser) return { ok: false, error: 'Please enter a valid handle (letters, numbers, _, ., -).' };

      // Save current signed-in profile before switching
      syncActiveProfileSnapshot();

      const key = cleanUser.toLowerCase();
      const existing = state.profiles[key];
      const cleanDisplay = String(displayNameRaw || '').trim().slice(0, 32);
      const cleanRole = String(roleRaw || '').trim().slice(0, 40) || 'Beginner Defender';

      if (existing) {
        const loaded = sanitizeProfileData(existing);
        state.learnerName = cleanDisplay || loaded.learnerName || cleanUser;
        state.role = cleanRole || loaded.role;
        state.completedLessons = loaded.completedLessons;
        state.knowledgeChecks = loaded.knowledgeChecks;
        state.quizScores = loaded.quizScores;
        state.lastVisited = loaded.lastVisited;
      } else {
        // Carry over guest progress if coming from guest mode so work is never lost
        const carryOver = !state.auth.isSignedIn;
        state.learnerName = cleanDisplay || cleanUser;
        state.role = cleanRole;
        if (!carryOver) {
          state.completedLessons = {};
          state.knowledgeChecks = {};
          state.quizScores = {};
          state.lastVisited = safeClone(DEFAULT_PROFILE_DATA.lastVisited);
        }
      }

      state.auth = {
        isSignedIn: true,
        username: cleanUser,
        signedInAt: new Date().toISOString()
      };
      persist();
      return { ok: true, username: cleanUser };
    },

    signOut() {
      syncActiveProfileSnapshot();
      state.auth = safeClone(DEFAULT_STATE.auth);
      state.learnerName = DEFAULT_PROFILE_DATA.learnerName;
      state.role = DEFAULT_PROFILE_DATA.role;
      state.completedLessons = {};
      state.knowledgeChecks = {};
      state.quizScores = {};
      state.lastVisited = safeClone(DEFAULT_PROFILE_DATA.lastVisited);
      persist();
    },

    getSavedProfiles() {
      return Object.values(state.profiles || {});
    },

    setLearnerName(name) {
      const cleaned = String(name || '').trim().slice(0, 32);
      state.learnerName = cleaned || (state.auth.isSignedIn ? state.auth.username : 'Defender');
      persist();
    },

    isLessonComplete(moduleId, lessonId) {
      return Boolean(state.completedLessons[lessonKey(moduleId, lessonId)]);
    },

    toggleLessonComplete(moduleId, lessonId) {
      const key = lessonKey(moduleId, lessonId);
      if (state.completedLessons[key]) {
        delete state.completedLessons[key];
      } else {
        state.completedLessons[key] = true;
      }
      persist();
      return Boolean(state.completedLessons[key]);
    },

    markLessonComplete(moduleId, lessonId) {
      const key = lessonKey(moduleId, lessonId);
      if (!state.completedLessons[key]) {
        state.completedLessons[key] = true;
        persist();
      }
    },

    recordKnowledgeCheck(moduleId, lessonId, passed) {
      const key = lessonKey(moduleId, lessonId);
      state.knowledgeChecks[key] = Boolean(passed);
      if (passed) {
        state.completedLessons[key] = true;
      }
      persist();
    },

    setLastVisited(moduleId, lessonId) {
      state.lastVisited = {
        moduleId,
        lessonId,
        timestamp: new Date().toISOString()
      };
      persist();
    },

    recordQuizScore(quizId, score, total) {
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const existing = state.quizScores[quizId];
      state.quizScores[quizId] = {
        bestScore: existing ? Math.max(existing.bestScore, score) : score,
        lastScore: score,
        total,
        bestPercentage: existing ? Math.max(existing.bestPercentage, percentage) : percentage,
        lastPercentage: percentage,
        attempts: existing ? existing.attempts + 1 : 1,
        lastAttemptAt: new Date().toISOString()
      };
      persist();
      return state.quizScores[quizId];
    },

    getModuleProgress(mod) {
      const total = mod.lessons.length;
      const completed = mod.lessons.filter((l) => Boolean(state.completedLessons[lessonKey(mod.id, l.id)])).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, percent };
    },

    getOverallProgress(modules) {
      let totalLessons = 0;
      let completedLessons = 0;
      modules.forEach((mod) => {
        totalLessons += mod.lessons.length;
        completedLessons += mod.lessons.filter((l) => Boolean(state.completedLessons[lessonKey(mod.id, l.id)])).length;
      });
      const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

      const quizValues = Object.values(state.quizScores);
      const completedQuizzes = quizValues.length;
      const avgQuizPercent = completedQuizzes > 0
        ? Math.round(quizValues.reduce((acc, q) => acc + q.bestPercentage, 0) / completedQuizzes)
        : 0;

      return {
        totalLessons,
        completedLessons,
        percent,
        completedQuizzes,
        avgQuizPercent
      };
    },

    getContinueTarget(modules) {
      const last = state.lastVisited;
      if (last && last.moduleId) {
        const mod = modules.find((m) => m.id === last.moduleId);
        if (mod) {
          const lesson = mod.lessons.find((l) => l.id === last.lessonId) || mod.lessons[0];
          if (lesson && !this.isLessonComplete(mod.id, lesson.id)) {
            return { module: mod, lesson, reason: 'Resume where you left off' };
          }
        }
      }

      for (const mod of modules) {
        for (const lesson of mod.lessons) {
          if (!this.isLessonComplete(mod.id, lesson.id)) {
            return { module: mod, lesson, reason: 'Next recommended lesson' };
          }
        }
      }

      return {
        module: modules[0],
        lesson: modules[0].lessons[0],
        reason: 'All modules completed — review anytime'
      };
    },

    resetAll() {
      const authBackup = safeClone(state.auth);
      const profilesBackup = safeClone(state.profiles);
      state = safeClone(DEFAULT_STATE);
      state.auth = authBackup;
      state.profiles = profilesBackup;
      if (state.auth.isSignedIn && state.auth.username) {
        state.learnerName = state.auth.username;
      }
      persist();
    }
  };

  global.CyberLearn = global.CyberLearn || {};
  global.CyberLearn.Store = Store;
})(window);
