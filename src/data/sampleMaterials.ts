import type { StudyDocument, ExamGoal, SubjectPriority } from '../types';

export const SAMPLE_DOCUMENTS: StudyDocument[] = [
  {
    id: 'doc-bio-101',
    title: 'Cellular Respiration & ATP Synthesis',
    fileName: 'cellular_respiration_notes.md',
    fileType: 'md',
    subject: 'Biology',
    uploadedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    pageCount: 3,
    wordCount: 342,
    completed: true,
    rawText: `# Chapter 1: Introduction to Cellular Respiration
Cellular Respiration is defined as the metabolic process by which cells convert biochemical energy from nutrients into adenosine triphosphate (ATP), releasing waste products.
Glucose serves as the primary fuel molecule in most eukaryotic cells. The overall equation summarizes the oxidation of glucose in the presence of oxygen to produce carbon dioxide, water, and ATP.

# Chapter 2: Glycolysis and the Citric Acid Cycle
Glycolysis is defined as the anaerobic breakdown of one six-carbon glucose molecule into two three-carbon pyruvate molecules in the cytoplasm. This pathway produces a net gain of 2 ATP and 2 NADH molecules.
The Citric Acid Cycle, also known as the Krebs Cycle, occurs in the mitochondrial matrix. Pyruvate is converted into Acetyl-CoA before entering the cycle, generating NADH, FADH2, and GTP.

# Chapter 3: Oxidative Phosphorylation
Oxidative Phosphorylation refers to the final stage of cellular respiration occurring across the inner mitochondrial membrane. The Electron Transport Chain transfers electrons from NADH and FADH2 to molecular oxygen, pumping protons into the intermembrane space.
Chemiosmosis is defined as the movement of protons down their electrochemical gradient through ATP Synthase, driving the phosphorylation of ADP into ATP. Roughly 30 to 32 ATP molecules are generated per glucose molecule.`,
    chunks: [
      {
        id: 'chunk-bio-1',
        documentId: 'doc-bio-101',
        pageNumber: 1,
        heading: 'Chapter 1: Introduction to Cellular Respiration',
        text: 'Cellular Respiration is defined as the metabolic process by which cells convert biochemical energy from nutrients into adenosine triphosphate (ATP), releasing waste products. Glucose serves as the primary fuel molecule in most eukaryotic cells.',
      },
      {
        id: 'chunk-bio-2',
        documentId: 'doc-bio-101',
        pageNumber: 2,
        heading: 'Chapter 2: Glycolysis and the Citric Acid Cycle',
        text: 'Glycolysis is defined as the anaerobic breakdown of one six-carbon glucose molecule into two three-carbon pyruvate molecules in the cytoplasm. This pathway produces a net gain of 2 ATP and 2 NADH molecules. The Citric Acid Cycle occurs in the mitochondrial matrix.',
      },
      {
        id: 'chunk-bio-3',
        documentId: 'doc-bio-101',
        pageNumber: 3,
        heading: 'Chapter 3: Oxidative Phosphorylation',
        text: 'Oxidative Phosphorylation refers to the final stage of cellular respiration occurring across the inner mitochondrial membrane. Chemiosmosis is defined as the movement of protons down their electrochemical gradient through ATP Synthase, driving the phosphorylation of ADP into ATP.',
      },
    ],
  },
  {
    id: 'doc-cs-201',
    title: 'Data Structures: Trees, Graphs & Complexity',
    fileName: 'cs_data_structures.md',
    fileType: 'md',
    subject: 'Computer Science',
    uploadedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    pageCount: 3,
    wordCount: 318,
    completed: false,
    rawText: `# Chapter 1: Asymptotic Complexity
Big-O Notation is defined as a mathematical notation that describes the upper bound of an algorithm's time or space complexity as input size grows toward infinity.
Constant time O(1) operations execute in fixed steps, while Binary Search achieves O(log n) logarithmic complexity on sorted arrays.

# Chapter 2: Binary Search Trees
A Binary Search Tree (BST) is defined as a rooted binary tree where each node stores a key greater than all keys in its left subtree and less than all keys in its right subtree.
Self-balancing trees such as AVL Trees and Red-Black Trees maintain O(log n) height to prevent worst-case linear degradation.

# Chapter 3: Graph Traversal Algorithms
Breadth-First Search (BFS) refers to a level-order graph traversal algorithm that uses a Queue data structure to find the shortest path in unweighted graphs.
Depth-First Search (DFS) uses a Stack or recursion to explore as far as possible along each branch before backtracking. Dijkstra's Algorithm computes shortest paths in weighted graphs with non-negative edge weights.`,
    chunks: [
      {
        id: 'chunk-cs-1',
        documentId: 'doc-cs-201',
        pageNumber: 1,
        heading: 'Chapter 1: Asymptotic Complexity',
        text: 'Big-O Notation is defined as a mathematical notation that describes the upper bound of an algorithm time or space complexity as input size grows. Binary Search achieves O(log n) logarithmic complexity on sorted arrays.',
      },
      {
        id: 'chunk-cs-2',
        documentId: 'doc-cs-201',
        pageNumber: 2,
        heading: 'Chapter 2: Binary Search Trees',
        text: 'A Binary Search Tree (BST) is defined as a rooted binary tree where each node stores a key greater than all keys in its left subtree and less than all keys in its right subtree. Self-balancing trees such as AVL Trees maintain O(log n) height.',
      },
      {
        id: 'chunk-cs-3',
        documentId: 'doc-cs-201',
        pageNumber: 3,
        heading: 'Chapter 3: Graph Traversal Algorithms',
        text: 'Breadth-First Search (BFS) refers to a level-order graph traversal algorithm that uses a Queue data structure to find the shortest path in unweighted graphs. Depth-First Search (DFS) uses a Stack or recursion.',
      },
    ],
  },
];

export const SAMPLE_EXAMS: ExamGoal[] = [
  {
    id: 'exam-bio-midterm',
    subject: 'Biology',
    examTitle: 'Molecular Biology Midterm',
    examDate: new Date(Date.now() + 86400000 * 9).toISOString().slice(0, 10),
    targetScore: 90,
  },
  {
    id: 'exam-cs-final',
    subject: 'Computer Science',
    examTitle: 'Algorithms & Data Structures Exam',
    examDate: new Date(Date.now() + 86400000 * 14).toISOString().slice(0, 10),
    targetScore: 88,
  },
];

export const SAMPLE_PRIORITIES: SubjectPriority[] = [
  { subject: 'Biology', priority: 'high', weeklyHoursTarget: 6 },
  { subject: 'Computer Science', priority: 'medium', weeklyHoursTarget: 5 },
];
