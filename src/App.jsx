import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import CodeEditor from "./components/CodeEditor";
import { generateBoilerplate } from "./data/boilerplateGenerator";
import { getAllQuestions } from "./data/roadmapData";
import "./App.css";

// Default code when no problem is selected
const DEFAULT_CODE = `public class Main
{
    public static void main(String[] args)
    {
        
    }
}`;

const getCodeStorageKey = (questionId) =>
  questionId ? `j-void-code-${questionId}` : "j-void-code-default";

const getInitialSession = () => {
  const savedQuestionId = localStorage.getItem("j-void-active-question");
  if (savedQuestionId) {
    const found = getAllQuestions().find((q) => q.id === savedQuestionId);
    if (found) {
      const savedCode = localStorage.getItem(getCodeStorageKey(found.id));
      return {
        question: found,
        code: savedCode !== null ? savedCode : generateBoilerplate(found.title),
      };
    }
  }
  const defaultSaved = localStorage.getItem(getCodeStorageKey(null));
  return {
    question: null,
    code: defaultSaved !== null ? defaultSaved : DEFAULT_CODE,
  };
};

function App() {
  // Theme state with localStorage persistence
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("j-void-theme");
    return saved || "dark";
  });

  // Active problem and editor code state with localStorage persistence
  const [session, setSession] = useState(getInitialSession);
  const { question: selectedQuestion, code } = session;

  // Reset confirmation modal state
  const [showResetModal, setShowResetModal] = useState(false);

  // Bookmark count for status bar
  const [bookmarksCount, setBookmarksCount] = useState(0);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("j-void-theme", theme);
  }, [theme]);

  // Handle theme toggle
  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Handle question selection
  const handleQuestionSelect = (question) => {
    if (question) {
      localStorage.setItem("j-void-active-question", question.id);
      const storageKey = getCodeStorageKey(question.id);
      const savedCode = localStorage.getItem(storageKey);
      const nextCode =
        savedCode !== null ? savedCode : generateBoilerplate(question.title);
      if (savedCode === null) {
        localStorage.setItem(storageKey, nextCode);
      }
      setSession({ question, code: nextCode });
    } else {
      localStorage.removeItem("j-void-active-question");
      const savedCode = localStorage.getItem(getCodeStorageKey(null));
      setSession({
        question: null,
        code: savedCode !== null ? savedCode : DEFAULT_CODE,
      });
    }
  };

  // Handle code changes from editor
  const handleCodeChange = (newCode) => {
    localStorage.setItem(getCodeStorageKey(selectedQuestion?.id), newCode);
    setSession((prev) => ({ ...prev, code: newCode }));
  };

  // Handle resetting code to default boilerplate
  const handleResetCode = () => {
    setShowResetModal(true);
  };

  const handleConfirmReset = () => {
    const nextCode = selectedQuestion
      ? generateBoilerplate(selectedQuestion.title)
      : DEFAULT_CODE;
    localStorage.setItem(getCodeStorageKey(selectedQuestion?.id), nextCode);
    setSession((prev) => ({ ...prev, code: nextCode }));
    setShowResetModal(false);
  };

  const handleCancelReset = () => {
    setShowResetModal(false);
  };

  // Close reset modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && showResetModal) {
        setShowResetModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showResetModal]);

  return (
    <div className="app-container">
      <Header
        selectedQuestion={selectedQuestion}
        onQuestionSelect={handleQuestionSelect}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        code={code}
        onResetCode={handleResetCode}
      />
      <div className="main-content">
        <CodeEditor
          code={code}
          onChange={handleCodeChange}
          theme={theme}
          onBookmarksChange={setBookmarksCount}
          problemId={selectedQuestion?.id ?? "default"}
        />
      </div>

      <footer className="status-bar">
        <div className="status-bar-left">
          <span className="footer-project">J-Void</span>
          <span className="footer-dot">·</span>
          <span className="footer-desc">Distraction-free Java practice</span>
          {bookmarksCount > 0 && (
            <span className="status-item status-bookmark">
              <span className="bookmark-status-dot" />
              {bookmarksCount} {bookmarksCount === 1 ? "bookmark" : "bookmarks"}
            </span>
          )}
        </div>
        <div className="status-bar-right">
          <a
            href="https://shreyansr.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="status-link"
          >
            <span>Shreyan Sardar</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="link-icon"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
          <span className="status-divider">/</span>
          <a
            href="https://github.com/shreyansr01/j-void"
            target="_blank"
            rel="noreferrer"
            className="status-link"
          >
            <span>GitHub</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="link-icon"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
        </div>
      </footer>

      {showResetModal && (
        <div
          className="modal-overlay"
          onClick={handleCancelReset}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 id="reset-modal-title">Reset Code</h3>
            <p>
              Reset to the starter template? Your current changes will be cleared.
            </p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={handleCancelReset}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleConfirmReset}>
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
