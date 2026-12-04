import type {
  AiPromptDemo,
  BinarySearchDataset,
  BinarySearchStep,
  HeroSceneId,
  SceneDefinition,
  StudyUnitDemo,
  VerifiedPyqItem,
} from "./types";

export const HERO_SCENES: readonly SceneDefinition[] = [
  {
    id: "algorithm",
    code: "01",
    label: "Visual Learning",
    shortLabel: "Algorithms",
    breadcrumbLeaf: "Binary Search",
    durationMs: 12000,
  },
  {
    id: "notes",
    code: "02",
    label: "Study Notes",
    shortLabel: "Notes",
    breadcrumbLeaf: "Unit 3 · Trees",
    durationMs: 10000,
  },
  {
    id: "ai",
    code: "03",
    label: "AI Assistant",
    shortLabel: "AI Tutor",
    breadcrumbLeaf: "AI Explanation",
    durationMs: 12000,
  },
  {
    id: "scientific",
    code: "04",
    label: "Interactive 3D Lab",
    shortLabel: "3D Lab",
    breadcrumbLeaf: "Scientific Lab",
    durationMs: 14000,
  },
  {
    id: "pyq",
    code: "05",
    label: "Previous Year Questions",
    shortLabel: "PYQs",
    breadcrumbLeaf: "RGPV PYQs",
    durationMs: 10000,
  },
] as const;

export const TOTAL_CYCLE_MS = HERO_SCENES.reduce(
  (sum, scene) => sum + scene.durationMs,
  0
);

export function getSceneDefinition(id: HeroSceneId): SceneDefinition {
  return HERO_SCENES.find((scene) => scene.id === id) ?? HERO_SCENES[0];
}

export function getNextSceneIndex(currentIndex: number): number {
  return (currentIndex + 1) % HERO_SCENES.length;
}

// ─── Scene 01: Deterministic Binary Search Engine ─────────────────────────────

export const BINARY_SEARCH_CODE: readonly string[] = [
  "function binarySearch(arr: number[], target: number): number {",
  "  let low = 0, high = arr.length - 1;",
  "  while (low <= high) {",
  "    const mid = Math.floor((low + high) / 2);",
  "    if (arr[mid] === target) return mid;",
  "    if (arr[mid] < target) low = mid + 1;",
  "    else high = mid - 1;",
  "  }",
  "  return -1;",
  "}",
];

export const BINARY_SEARCH_DATASETS: readonly BinarySearchDataset[] = [
  {
    id: "find-42",
    label: "target = 42",
    array: [4, 11, 18, 25, 31, 42, 56, 68, 74, 89],
    target: 42,
  },
  {
    id: "find-18",
    label: "target = 18",
    array: [4, 11, 18, 25, 31, 42, 56, 68, 74, 89],
    target: 18,
  },
  {
    id: "find-74",
    label: "target = 74",
    array: [4, 11, 18, 25, 31, 42, 56, 68, 74, 89],
    target: 74,
  },
];

/**
 * Computes a deterministic execution trace for binary search on a sorted array.
 * Every step mirrors the exact state of the search pointers and highlighted line.
 */
export function buildBinarySearchTrace(
  array: readonly number[],
  target: number
): BinarySearchStep[] {
  const steps: BinarySearchStep[] = [];
  let low = 0;
  let high = array.length - 1;
  const eliminated = new Set<number>();

  steps.push({
    stepIndex: 0,
    low,
    high,
    mid: null,
    activeLine: 2,
    comparison: `Range [${low}..${high}] initialized`,
    operation: `Initialize search bounds across ${array.length} sorted elements`,
    eliminatedIndices: [],
    foundIndex: null,
    status: "init",
  });

  let stepCounter = 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midVal = array[mid];

    if (midVal === target) {
      steps.push({
        stepIndex: stepCounter++,
        low,
        high,
        mid,
        activeLine: 5,
        comparison: `arr[${mid}] (${midVal}) === ${target}`,
        operation: `Match confirmed at index ${mid}`,
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        foundIndex: mid,
        status: "found",
      });
      return steps;
    }

    if (midVal < target) {
      for (let idx = low; idx <= mid; idx++) {
        eliminated.add(idx);
      }
      const nextLow = mid + 1;
      steps.push({
        stepIndex: stepCounter++,
        low,
        high,
        mid,
        activeLine: 6,
        comparison: `arr[${mid}] (${midVal}) < ${target}`,
        operation: `Discard left half [0..${mid}], advance low → ${nextLow}`,
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        foundIndex: null,
        status: "narrow-right",
      });
      low = nextLow;
    } else {
      for (let idx = mid; idx <= high; idx++) {
        eliminated.add(idx);
      }
      const nextHigh = mid - 1;
      steps.push({
        stepIndex: stepCounter++,
        low,
        high,
        mid,
        activeLine: 7,
        comparison: `arr[${mid}] (${midVal}) > ${target}`,
        operation: `Discard right half [${mid}..${array.length - 1}], set high → ${nextHigh}`,
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        foundIndex: null,
        status: "narrow-left",
      });
      high = nextHigh;
    }
  }

  steps.push({
    stepIndex: stepCounter,
    low,
    high,
    mid: null,
    activeLine: 9,
    comparison: `low (${low}) > high (${high})`,
    operation: `Target ${target} not present in array; return -1`,
    eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
    foundIndex: null,
    status: "not-found",
  });

  return steps;
}

// ─── Scene 02: Verified RGPV AL-303 Syllabus & Notes ──────────────────────────

export const STUDY_UNIT_DEMOS: readonly StudyUnitDemo[] = [
  {
    id: "unit-3-trees",
    unitNumber: "Unit 3",
    subjectCode: "AL-303",
    title: "Binary Search & AVL Trees",
    subtitle: "Height-balanced hierarchical search structures",
    keyEquation: "BF(v) = height(v.left) − height(v.right) ∈ {−1, 0, +1}",
    equationCaption:
      "AVL invariant maintains O(log₂ n) worst-case lookup depth",
    notes: [
      "Binary Search Tree property: left subtree keys < node.key < right subtree keys.",
      "Maximum nodes in a binary tree of height h equals 2^(h + 1) − 1.",
      "AVL single rotations (LL, RR) and double rotations (LR, RL) restore balance in O(1) structural pointer updates.",
      "Inorder traversal of any valid BST always yields sorted ascending keys.",
    ],
    keyTerms: [
      {
        term: "Balance Factor",
        detail:
          "Height difference between left and right subtrees; rebalanced when |BF| > 1.",
      },
      {
        term: "Tree Rotations",
        detail:
          "Local LL, RR, LR, RL transformations preserving inorder sequence.",
      },
      {
        term: "B+ Tree Indexing",
        detail:
          "Multi-way balanced leaves linked sequentially for disk-page range queries.",
      },
    ],
    weightage: "High Priority · 8 hrs",
    relatedPyqLabel: "Dec 2024 Q.3(b) · Jun 2024 Q.5(b)",
    href: "/rgpv/aiml/semester-3/al-303/syllabus",
  },
  {
    id: "unit-4-graphs",
    unitNumber: "Unit 4",
    subjectCode: "AL-303",
    title: "Graphs & Shortest Paths",
    subtitle: "BFS, DFS, Minimum Spanning Trees & Dijkstra",
    keyEquation: "T(Dijkstra) = O((V + E) log V)   ·   |E_MST| = |V| − 1",
    equationCaption:
      "Greedy edge relaxation over adjacency lists with binary min-heap",
    notes: [
      "Adjacency list stores O(V + E) space, ideal for sparse engineering networks.",
      "BFS uses a FIFO queue to discover shortest unweighted hop distances layer by layer.",
      "Kruskal sorts edges globally with Disjoint Set Union; Prim grows a single connected tree.",
      "Dijkstra assumes non-negative edge weights w(u, v) ≥ 0 for optimal prefix relaxation.",
    ],
    keyTerms: [
      {
        term: "BFS vs DFS",
        detail:
          "Queue-backed breadth level scan vs stack/recursion depth exploration.",
      },
      {
        term: "MST Property",
        detail:
          "Cycle-free spanning subgraph minimizing total edge weight across all V vertices.",
      },
      {
        term: "Cut Property",
        detail:
          "Lightest edge crossing any vertex partition belongs to a valid MST.",
      },
    ],
    weightage: "Core Module · 8 hrs",
    relatedPyqLabel: "Dec 2024 Q.5(a) · Dec 2023 Q.4(b)",
    href: "/rgpv/aiml/semester-3/al-303/syllabus",
  },
  {
    id: "unit-5-searching",
    unitNumber: "Unit 5",
    subjectCode: "AL-303",
    title: "Sorting, Searching & Hashing",
    subtitle: "Asymptotic trade-offs and O(1) expected indexing",
    keyEquation: "T(n) = T(n/2) + O(1) ⇒ Θ(log₂ n)",
    equationCaption:
      "Recurrence relation for Binary Search & balanced divide-and-conquer",
    notes: [
      "Binary Search requires monotonic order and achieves Θ(log₂ n) worst-case comparisons.",
      "Merge Sort guarantees O(n log n) stably; Quick Sort averages O(n log n) in-place.",
      "Hash tables map keys via h(k) = k mod m with collision handling via chaining or open addressing.",
      "Load factor α = n / m governs expected probe count during insertion and lookup.",
    ],
    keyTerms: [
      {
        term: "Linear Probing",
        detail: "Open addressing sequence h(k, i) = (h'(k) + i) mod m.",
      },
      {
        term: "Stability",
        detail:
          "Preserves relative order of equal keys (Merge & Insertion Sort).",
      },
      {
        term: "Heap Sort",
        detail:
          "In-place O(n log n) sorting using max-heap extract-max iterations.",
      },
    ],
    weightage: "Exam Frequent · 8 hrs",
    relatedPyqLabel: "Dec 2024 Q.6(b), Q.7(a)",
    href: "/rgpv/aiml/semester-3/al-303/syllabus",
  },
];

// ─── Scene 03: Predefined AI Learning Assistant Demo ──────────────────────────

export const AI_DEMO_PROMPT: AiPromptDemo = {
  id: "avl-rotations-demo",
  subjectCode: "AL-303",
  unitLabel: "Unit 3 · Trees",
  question:
    "What are AVL Trees? Explain the four rotations (LL, RR, LR, RL) used to rebalance after insertion.",
  marksBadge: "RGPV 7-Mark Structured Preview",
  steps: [
    {
      id: "step-1",
      heading: "1. Definition & Balance Invariant",
      body: "An AVL tree (Adelson-Velsky & Landis) is a self-balancing Binary Search Tree where the height difference between left and right subtrees of every node stays within [−1, +1].",
      formula: "BF(node) = h(left) − h(right),   |BF(node)| ≤ 1",
    },
    {
      id: "step-2",
      heading: "2. Single Rotations (LL & RR)",
      body: "When an imbalance occurs along the outer path—Left-Left (BF = +2, child BF ≥ 0) or Right-Right (BF = −2, child BF ≤ 0)—a single right or left rotation restores height balance in O(1) pointer updates.",
    },
    {
      id: "step-3",
      heading: "3. Double Rotations (LR & RL)",
      body: "When insertion bends inward (Left-Right or Right-Left), first rotate the child subtree outward to align the path, then rotate the unbalanced ancestor in the opposite direction.",
    },
    {
      id: "step-4",
      heading: "4. Complexity & Exam Takeaway",
      body: "Guaranteed logarithmic tree height ensures search, insertion, and deletion each run in O(log n) worst-case time, avoiding skewed O(n) BST degradation.",
    },
  ],
  checklist: [
    "State formal BF(v) = h_L − h_R inequality",
    "Contrast outer (LL/RR) vs zig-zag (LR/RL) imbalances",
    "Show pointer diagram + inorder preservation",
    "Conclude with Θ(log n) height bound",
  ],
  href: "/rgpv/aiml/semester-3/al-303/ai",
};

// ─── Scene 05: Verified RGPV AL-303 Official PYQs ─────────────────────────────
// Sourced verbatim from content/rgpv/aiml/semester-3/al-303/pyqs.json (non-predicted exams only).

export const VERIFIED_PYQS: readonly VerifiedPyqItem[] = [
  {
    id: "dec24-q3b",
    exam: "December 2024",
    paperSlug: "december-2024",
    questionRef: "Q.3 (b)",
    unit: "Unit 3",
    topic: "Binary Search Tree",
    questionText:
      "How to insert and delete an element into a binary search tree and write down the code for the insertion.",
    marks: "7 Marks",
    answerOutline: [
      "Compare key recursively against root to locate the null insertion slot.",
      "Handle 3 deletion cases: leaf node, single child, and two-child inorder successor replacement.",
      "Provide iterative or recursive C/TypeScript insertNode() routine with O(h) trace.",
    ],
    href: "/rgpv/aiml/semester-3/al-303/pyqs/december-2024",
  },
  {
    id: "dec24-q5a",
    exam: "December 2024",
    paperSlug: "december-2024",
    questionRef: "Q.5 (a)",
    unit: "Unit 4",
    topic: "Minimum Spanning Trees",
    questionText:
      "Compare Prim's algorithm with Kruskal's algorithm for finding minimum spanning trees.",
    marks: "7 Marks",
    answerOutline: [
      "Prim grows a connected tree vertex-by-vertex using a priority queue (O(E log V)).",
      "Kruskal sorts all edges globally and merges components via Union-Find.",
      "Contrast dense graph suitability (Prim) vs sparse edge-list efficiency (Kruskal).",
    ],
    href: "/rgpv/aiml/semester-3/al-303/pyqs/december-2024",
  },
  {
    id: "jun24-q5b",
    exam: "June 2024",
    paperSlug: "june-2024",
    questionRef: "Q.5 (b)",
    unit: "Unit 3",
    topic: "Binary Tree Bounds",
    questionText:
      "Show that the maximum number of nodes in a binary tree of height h is 2^(h+1)-1.",
    marks: "7 Marks",
    answerOutline: [
      "At level i (0 ≤ i ≤ h), a full binary tree contains at most 2^i nodes.",
      "Sum the geometric series ∑_{i=0}^{h} 2^i = (2^(h+1) − 1) / (2 − 1).",
      "Verify base case h = 0 (single root = 1 node) and inductive step.",
    ],
    href: "/rgpv/aiml/semester-3/al-303/pyqs/june-2024",
  },
  {
    id: "dec23-q3a",
    exam: "December 2023",
    paperSlug: "december-2023",
    questionRef: "Q.3 (a)",
    unit: "Unit 3",
    topic: "AVL Trees & Rotations",
    questionText:
      "Define AVL Trees. Explain its rotation operations with example. Construct AVL Tree by inserting the given data.",
    marks: "7 Marks",
    answerOutline: [
      "Define height balance condition |h(L) − h(R)| ≤ 1 for every node.",
      "Demonstrate LL, RR, LR, and RL rotation steps on imbalanced subtrees.",
      "Walk through sequential key insertion checking BF bottom-up.",
    ],
    href: "/rgpv/aiml/semester-3/al-303/pyqs/december-2023",
  },
];
