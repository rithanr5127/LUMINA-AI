import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ScreenType,
  UserProgress,
  ChatMessage,
  Note,
  StudyFile,
  KnowledgeNode,
  Flashcard,
  QuizQuestion,
  Achievement
} from '../types';

interface AppContextProps {
  currentScreen: ScreenType;
  setCurrentScreen: (screen: ScreenType) => void;
  theme: 'light' | 'dark' | 'auto';
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  userProgress: UserProgress;
  setUserProgress: React.Dispatch<React.SetStateAction<UserProgress>>;
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  sendMessage: (text: string) => void;
  isStreaming: boolean;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  activeNoteId: string | null;
  setActiveNoteId: (id: string | null) => void;
  addNote: (title: string, category: Note['category']) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  files: StudyFile[];
  addFile: (file: StudyFile) => void;
  knowledgeNodes: KnowledgeNode[];
  setKnowledgeNodes: React.Dispatch<React.SetStateAction<KnowledgeNode[]>>;
  flashcards: Flashcard[];
  setFlashcards: React.Dispatch<React.SetStateAction<Flashcard[]>>;
  quizzes: QuizQuestion[];
  setQuizzes: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
  achievements: Achievement[];
  setAchievements: React.Dispatch<React.SetStateAction<Achievement[]>>;
  aiPersonality: 'Socratic' | 'Enthusiastic' | 'Scientific' | 'Pragmatic';
  setAiPersonality: (personality: 'Socratic' | 'Enthusiastic' | 'Scientific' | 'Pragmatic') => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  setFontSize: (size: 'sm' | 'base' | 'lg' | 'xl') => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

// Core initial data
const initialProgress: UserProgress = {
  name: "Alex Mercer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
  level: 4,
  xp: 2840,
  xpNextLevel: 5000,
  coins: 380,
  streak: 7,
  studyTimeToday: 42,
  studyGoalMinutes: 60,
  consistencyScore: 92,
  learningVelocity: 4.8,
  examCountdownDays: 14,
  burnoutRisk: 'moderate',
  readinessPercentage: 81
};

const initialChatMessages: ChatMessage[] = [
  {
    id: 'm1',
    role: 'assistant',
    content: "Hi Alex! I'm **Lumina**, your AI Learning Companion. Today, we're tracking a countdown of 14 days until your **Physics Exam**. We'll focus on your weakest area: **Quantum Tunneling**. \n\nWhat would you like to review first? I can explain the concepts, guide you through a practice problem, or help you structure your notes.",
    timestamp: "10:30 AM",
    suggestions: [
      "Explain Quantum Tunneling simply",
      "Give me a quick Quantum quiz",
      "Review my notes on Wavefunctions"
    ]
  }
];

const initialNotes: Note[] = [
  {
    id: 'n1',
    title: "Quantum Tunneling & Wave Mechanics",
    category: "Physics",
    content: `# Quantum Tunneling Principles

Quantum tunneling is a quantum mechanical phenomenon where a wavefunction can propagate through a potential barrier.

## Schrödinger Equation Core
The one-dimensional time-independent Schrödinger Equation:
$$-\\frac{\\hbar^2}{2m} \\frac{d^2\\psi(x)}{dx^2} + V(x)\\psi(x) = E\\psi(x)$$

Where:
- $\\psi(x)$ is the Wavefunction.
- $\\hbar$ is the reduced Planck's constant.
- $V(x)$ is the potential barrier.
- $E$ is the energy of the particle.

## Key Takeaway
If $E < V_0$ (where $V_0$ is the height of the potential barrier), classical physics says the particle will bounce back. However, quantum mechanics predicts a non-zero probability of the particle crossing the barrier.`,
    lastUpdated: "2 hours ago",
    isFavorite: true
  },
  {
    id: 'n2',
    title: "Eigenvalues & Spectral Theorem",
    category: "Math",
    content: `# Linear Algebra: Eigenvalues & Diagonalization

Eigenvalues and eigenvectors are fundamental to understanding linear transformations.

## Definition
Let $A$ be an $n \\times n$ matrix. A non-zero vector $v$ is an eigenvector of $A$ if:
$$Av = \\lambda v$$

Where:
- $\\lambda$ is the eigenvalue associated with eigenvector $v$.

## Applications in Machine Learning
- Principal Component Analysis (PCA)
- Graph Spectral Clustering
- Image Compression`,
    lastUpdated: "Yesterday",
    isFavorite: false
  }
];

const initialFiles: StudyFile[] = [
  {
    id: 'f1',
    name: "quantum_physics_core.pdf",
    size: "4.2 MB",
    uploadDate: "June 20, 2026",
    summary: "This document covers the foundations of wave mechanics, quantum superposition, operators, and potential barrier tunneling, complete with mathematical formulas and wave function properties.",
    extractedConcepts: ["Wave-particle duality", "Superposition", "Potential barrier", "Transmission coefficient"]
  },
  {
    id: 'f2',
    name: "linear_algebra_notes.pdf",
    size: "2.8 MB",
    uploadDate: "June 22, 2026",
    summary: "Comprehensive guide to matrix transformations, vector spaces, eigenvalues, eigenvectors, and positive definite matrices.",
    extractedConcepts: ["Vector Space", "Kernel", "Linear Independence", "Spectral Decomposition"]
  }
];

const initialKnowledgeNodes: KnowledgeNode[] = [
  // Physics track
  { id: 'p1', label: 'Wave Mechanics', x: 250, y: 150, connections: ['p2', 'p3'], type: 'core', category: 'Physics', status: 'mastered' },
  { id: 'p2', label: 'Quantum Tunneling', x: 180, y: 260, connections: [], type: 'sub', category: 'Physics', status: 'learning' },
  { id: 'p3', label: 'Superposition & Spin', x: 320, y: 260, connections: ['p4'], type: 'sub', category: 'Physics', status: 'mastered' },
  { id: 'p4', label: 'Quantum Computing', x: 380, y: 360, connections: [], type: 'leaf', category: 'Physics', status: 'locked' },

  // Math track
  { id: 'm1', label: 'Linear Algebra', x: 500, y: 150, connections: ['m2', 'm3'], type: 'core', category: 'Math', status: 'mastered' },
  { id: 'm2', label: 'Eigenvalues & Vectors', x: 440, y: 260, connections: ['c2'], type: 'sub', category: 'Math', status: 'mastered' },
  { id: 'm3', label: 'Vector Calculus', x: 560, y: 260, connections: [], type: 'sub', category: 'Math', status: 'learning' },

  // Computer Science track
  { id: 'c1', label: 'Machine Learning', x: 750, y: 150, connections: ['c2', 'c3'], type: 'core', category: 'Computer Science', status: 'learning' },
  { id: 'c2', label: 'Neural Networks', x: 680, y: 320, connections: [], type: 'sub', category: 'Computer Science', status: 'learning' },
  { id: 'c3', label: 'Reinforcement Learning', x: 820, y: 280, connections: [], type: 'leaf', category: 'Computer Science', status: 'locked' }
];

const initialFlashcards: Flashcard[] = [
  { id: 'fc1', question: "What is the physical meaning of the wavefunction squared ($|\\psi|^2$)?", answer: "It represents the probability density of finding the particle at a given position and time, as defined by the Born Rule.", subject: "Physics", difficulty: "medium", box: 3, nextReview: "Tomorrow" },
  { id: 'fc2', question: "What does the Spectral Theorem state for real symmetric matrices?", answer: "Every real symmetric matrix can be diagonalized by an orthogonal matrix, and its eigenvalues are all real.", subject: "Math", difficulty: "hard", box: 2, nextReview: "In 2 hours" },
  { id: 'fc3', question: "What is the difference between supervised and unsupervised learning?", answer: "Supervised learning trains on labeled data (inputs mapped to known targets), while unsupervised learning discovers patterns and structures from unlabeled data.", subject: "Computer Science", difficulty: "easy", box: 5, nextReview: "In 6 days" },
  { id: 'fc4', question: "Describe Heisenberg's Uncertainty Principle mathematically.", answer: "$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$. It states that the position and momentum of a particle cannot be simultaneously measured with arbitrary precision.", subject: "Physics", difficulty: "medium", box: 4, nextReview: "In 4 days" }
];

const initialQuizzes: QuizQuestion[] = [
  {
    id: 'q1',
    question: "If the energy $E$ of a quantum particle is less than the barrier height $V_0$, what is the transmission coefficient $T$?",
    options: [
      "Always equal to 1",
      "Always equal to 0",
      "Exponentially decaying, but non-zero",
      "Oscillatory between 0 and 1"
    ],
    correctAnswer: 2,
    explanation: "Under the quantum potential barrier, the wavefunction becomes an exponentially decaying function, meaning the transmission coefficient T decays exponentially with width, but remains non-zero.",
    difficulty: "hard"
  },
  {
    id: 'q2',
    question: "Which of the following matrices is symmetric?",
    options: [
      "A matrix that equals its inverse",
      "A matrix that equals its transpose ($A = A^T$)",
      "A matrix with a determinant of zero",
      "A matrix with eigenvalues all equal to 1"
    ],
    correctAnswer: 1,
    explanation: "A symmetric matrix is equal to its transpose, meaning $a_{ij} = a_{ji}$ for all indices i and j.",
    difficulty: "easy"
  },
  {
    id: 'q3',
    question: "In Machine Learning, what is the primary role of the activation function in a neural network?",
    options: [
      "To normalize the weights of the connection",
      "To reduce the dimension of inputs",
      "To introduce non-linearity, allowing the model to learn complex patterns",
      "To prevent overfitting during backpropagation"
    ],
    correctAnswer: 2,
    explanation: "Without non-linear activation functions, any neural network would just act as a single linear regression model, regardless of depth. Activation functions introduce the non-linear boundaries.",
    difficulty: "medium"
  }
];

const initialAchievements: Achievement[] = [
  { id: 'a1', title: "Streak Master", description: "Maintain a study streak of 7 consecutive days", icon: "Flame", xpReward: 500, coinReward: 100, unlocked: true, unlockedAt: "Today", progress: 100 },
  { id: 'a2', title: "Deep Focus", description: "Complete a Pomodoro study timer session of 25 minutes", icon: "Clock", xpReward: 200, coinReward: 50, unlocked: false, progress: 60 },
  { id: 'a3', title: "Quiz Guru", description: "Score 100% on any practice test", icon: "Award", xpReward: 400, coinReward: 80, unlocked: false, progress: 0 },
  { id: 'a4', title: "Concept Mapper", description: "Unlock 5 connected nodes on the knowledge graph", icon: "GitCommit", xpReward: 300, coinReward: 60, unlocked: true, unlockedAt: "Yesterday", progress: 100 },
  { id: 'a5', title: "Polymath", description: "Complete activities in three different disciplines", icon: "Layers", xpReward: 600, coinReward: 150, unlocked: false, progress: 66 }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [theme, setTheme] = useState<'light' | 'dark' | 'auto'>('dark');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>('n1');
  const [files, setFiles] = useState<StudyFile[]>(initialFiles);
  const [knowledgeNodes, setKnowledgeNodes] = useState<KnowledgeNode[]>(initialKnowledgeNodes);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialFlashcards);
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(initialQuizzes);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [aiPersonality, setAiPersonality] = useState<AppContextProps['aiPersonality']>('Socratic');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');

  // Handle dark mode DOM sync
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // Auto theme detection
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      if (systemTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  const addXp = (amount: number) => {
    setUserProgress((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let nextThreshold = prev.xpNextLevel;
      
      while (newXp >= nextThreshold) {
        newXp -= nextThreshold;
        newLevel += 1;
        nextThreshold = Math.floor(nextThreshold * 1.5);
      }
      
      return {
        ...prev,
        level: newLevel,
        xp: newXp,
        xpNextLevel: nextThreshold
      };
    });
  };

  const addCoins = (amount: number) => {
    setUserProgress((prev) => ({
      ...prev,
      coins: prev.coins + amount
    }));
  };

  const addFile = (newFile: StudyFile) => {
    setFiles((prev) => [newFile, ...prev]);
    addXp(150);
  };

  const addNote = (title: string, category: Note['category']) => {
    const newNote: Note = {
      id: `n-${Date.now()}`,
      title,
      category,
      content: `# ${title}\n\nStart writing notes here... Use markdown shorthand!`,
      lastUpdated: "Just now",
      isFavorite: false
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
    addXp(100);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates, lastUpdated: "Just now" } : note))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
    }
  };

  // Simulate AI streaming response based on inputs
  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsStreaming(true);

    // AI logic simulations
    setTimeout(() => {
      let reply = "";
      let suggestions: string[] = [];
      let codeSnippet: ChatMessage['codeSnippet'] = undefined;
      let mathExpr: string | undefined = undefined;

      const cleanText = text.toLowerCase();

      if (cleanText.includes('tunneling') || cleanText.includes('explain quantum')) {
        reply = "Quantum tunneling occurs because particles like electrons exhibit wave-like behaviors, represented by their wavefunction $\\psi(x)$. \n\nWhen a wave encounters a potential energy barrier higher than its kinetic energy ($E < V_0$), the wavefunction does not immediately drop to zero. Instead, it decays exponentially inside the barrier:\n\n$$\\psi(x) = \\psi(0)e^{-\\kappa x}$$ \n\nIf the barrier is sufficiently thin, the wave amplitude remains non-zero at the far boundary, meaning there is a chance the particle will reappear on the other side! Under Socratic instruction, ask yourself: *If you increase the barrier width, how would the probability of finding the particle on the other side change?*";
        mathExpr = "\\psi(x) = \\psi(0)e^{-\\kappa x}";
        suggestions = ["How is transmission coefficient calculated?", "Explain Schrödinger barrier boundary conditions", "Solve a barrier tunneling problem"];
      } else if (cleanText.includes('quiz') || cleanText.includes('test')) {
        reply = "Let's do a quick quiz! Here is a question on linear algebra:\n\n**True or False:** If a matrix is diagonalizable, it is always invertible.\n\n*Think about the eigenvalues of the matrix!*";
        suggestions = ["True - diagonal implies invertible", "False - diagonal matrices can have 0 eigenvalues", "Give me a MCQ instead"];
      } else if (cleanText.includes('code') || cleanText.includes('python')) {
        reply = "Here is a Python function using NumPy to compute the eigenvalues and eigenvectors of a symmetric matrix. Note how `numpy.linalg.eigh` is optimized specifically for symmetric matrices (Hermitian):";
        codeSnippet = {
          language: "python",
          code: `import numpy as np

# Create a symmetric matrix
A = np.array([[4, 2], 
              [2, 3]])

# Compute eigenvalues and eigenvectors
eigenvalues, eigenvectors = np.linalg.eigh(A)

print("Eigenvalues:", eigenvalues)
print("Eigenvectors:\\n", eigenvectors)`
        };
        suggestions = ["What is the difference between eig and eigh?", "How is PCA related to eigenvectors?", "Explain the code line by line"];
      } else {
        reply = `Interesting query. As your ${aiPersonality} tutor, I suggest we connect this back to your exam preparation in Physics. 

Would you like to search the notes index for items matching "${text}" or build a practice quiz based on it?`;
        suggestions = ["Generate MCQ test", "Find matching notes", "Explain simply"];
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        codeSnippet,
        mathExpr,
        suggestions
      };

      setChatMessages((prev) => [...prev, aiMsg]);
      setIsStreaming(false);
      
      // Reward user with XP for interacting with AI
      addXp(50);
      addCoins(10);
    }, 1500);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        theme,
        setTheme,
        isAuthenticated,
        setIsAuthenticated,
        userProgress,
        setUserProgress,
        addXp,
        addCoins,
        chatMessages,
        setChatMessages,
        sendMessage,
        isStreaming,
        notes,
        setNotes,
        activeNoteId,
        setActiveNoteId,
        addNote,
        updateNote,
        deleteNote,
        files,
        addFile,
        knowledgeNodes,
        setKnowledgeNodes,
        flashcards,
        setFlashcards,
        quizzes,
        setQuizzes,
        achievements,
        setAchievements,
        aiPersonality,
        setAiPersonality,
        highContrast,
        setHighContrast,
        fontSize,
        setFontSize
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
