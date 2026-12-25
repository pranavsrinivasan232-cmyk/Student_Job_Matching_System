export const SKILL_ASSESSMENTS = [
  {
    id: 'asmt-react',
    title: 'React.js & Frontend Architecture',
    category: 'Frontend Development',
    badgeAwarded: 'React.js Certified Specialist',
    durationMinutes: 10,
    passingScorePercentage: 70,
    icon: 'Atom',
    description: 'Test your knowledge on React hooks, component lifecycle, virtual DOM, and modern state management.',
    questions: [
      {
        id: 'q1',
        question: 'Which React hook is primarily used to handle side effects such as data fetching, subscriptions, or manual DOM manipulations?',
        options: [
          'useState',
          'useEffect',
          'useContext',
          'useReducer'
        ],
        correctAnswer: 1,
        explanation: '`useEffect` is designed to synchronize a component with external systems and run side effects after rendering.'
      },
      {
        id: 'q2',
        question: 'What is the purpose of keys in React lists?',
        options: [
          'To directly apply CSS styles to elements',
          'To help React identify which items have changed, been added, or removed during reconciliation',
          'To bind click event handlers to specific array indices',
          'To automatically sort the rendered array in alphabetical order'
        ],
        correctAnswer: 1,
        explanation: 'Keys provide a stable identity to list elements so React can efficiently reconcile virtual DOM diffs without re-rendering all items.'
      },
      {
        id: 'q3',
        question: 'In React, what happens when you call a state updater function from `useState`?',
        options: [
          'The state changes synchronously and blocks thread execution',
          'A re-render is scheduled with the updated state',
          'The component unmounts and remounts immediately',
          'The entire webpage reloads from the server'
        ],
        correctAnswer: 1,
        explanation: 'React batches and schedules re-renders when state update functions are called, updating the UI asynchronously for performance.'
      },
      {
        id: 'q4',
        question: 'Which of the following is true regarding Controlled Components in React?',
        options: [
          'Form data is handled by the DOM itself using refs',
          'Form element values are controlled by React component state',
          'They cannot receive `onChange` events',
          'They only work with class-based components'
        ],
        correctAnswer: 1,
        explanation: 'In a controlled component, form element inputs derive their current value directly from state and update via state setters.'
      },
      {
        id: 'q5',
        question: 'What hook would you use to memoize the computed result of an expensive calculation between renders?',
        options: [
          'useMemo',
          'useCallback',
          'useRef',
          'useLayoutEffect'
        ],
        correctAnswer: 0,
        explanation: '`useMemo` caches the calculated return value of a function until its specified dependencies change.'
      }
    ]
  },
  {
    id: 'asmt-python',
    title: 'Python Programming & Problem Solving',
    category: 'Programming Languages',
    badgeAwarded: 'Python Problem Solving Pro',
    durationMinutes: 10,
    passingScorePercentage: 70,
    icon: 'Terminal',
    description: 'Assess foundational Python proficiency including data types, list comprehensions, decorators, and OOP.',
    questions: [
      {
        id: 'q1',
        question: 'What will be the output of `[x**2 for x in range(5) if x % 2 == 0]` in Python?',
        options: [
          '[0, 1, 4, 9, 16]',
          '[0, 4, 16]',
          '[4, 16]',
          '[1, 9]'
        ],
        correctAnswer: 1,
        explanation: '`range(5)` yields 0, 1, 2, 3, 4. The even values are 0, 2, 4. Their squares are 0, 4, 16.'
      },
      {
        id: 'q2',
        question: 'Which built-in Python data structure is mutable, ordered, and allows duplicate elements?',
        options: [
          'tuple',
          'set',
          'list',
          'frozenset'
        ],
        correctAnswer: 2,
        explanation: 'A `list` is mutable, ordered, and supports duplicates. Tuples are immutable, and sets do not allow duplicates.'
      },
      {
        id: 'q3',
        question: 'How do you handle exceptions in Python to ensure cleanup code always executes regardless of errors?',
        options: [
          'try ... catch',
          'try ... except ... finally',
          'try ... recover',
          'do ... rescue'
        ],
        correctAnswer: 1,
        explanation: 'The `finally` block in Python always executes after try and except blocks, perfect for resource release or file closing.'
      },
      {
        id: 'q4',
        question: 'What does the `*args` syntax in a Python function definition signify?',
        options: [
          'Passing parameters by reference only',
          'Accepting an arbitrary number of positional arguments as a tuple',
          'Enforcing strict type checking at runtime',
          'Allowing keyword arguments as a dictionary'
        ],
        correctAnswer: 1,
        explanation: '`*args` allows a function to accept any number of positional arguments packed into a tuple.'
      },
      {
        id: 'q5',
        question: 'What is the time complexity of searching for an element in a Python `dict` by key on average?',
        options: [
          'O(1)',
          'O(log n)',
          'O(n)',
          'O(n^2)'
        ],
        correctAnswer: 0,
        explanation: 'Python dictionaries are implemented using hash tables, offering O(1) average lookup time complexity.'
      }
    ]
  },
  {
    id: 'asmt-sql',
    title: 'Database Management & SQL',
    category: 'Databases & Storage',
    badgeAwarded: 'SQL & Database Practitioner',
    durationMinutes: 10,
    passingScorePercentage: 70,
    icon: 'Database',
    description: 'Evaluate relational database queries, JOIN operations, grouping, indexing, and normalization principles.',
    questions: [
      {
        id: 'q1',
        question: 'Which SQL clause is used to filter aggregated groups created by the `GROUP BY` clause?',
        options: [
          'WHERE',
          'HAVING',
          'ORDER BY',
          'FILTER BY'
        ],
        correctAnswer: 1,
        explanation: '`WHERE` filters individual rows before aggregation, while `HAVING` filters aggregated groups.'
      },
      {
        id: 'q2',
        question: 'Which type of JOIN returns all records from the left table, and matching records from the right table, filling nulls if no match?',
        options: [
          'INNER JOIN',
          'LEFT OUTER JOIN',
          'CROSS JOIN',
          'FULL OUTER JOIN'
        ],
        correctAnswer: 1,
        explanation: 'A `LEFT OUTER JOIN` (or LEFT JOIN) preserves all rows from the left table and inserts NULL for unmatched right table columns.'
      },
      {
        id: 'q3',
        question: 'What does the ACID acronym stand for in database transaction management?',
        options: [
          'Accuracy, Consistency, Integrity, Durability',
          'Atomicity, Consistency, Isolation, Durability',
          'Availability, Concurrency, Indexing, Delivery',
          'Authentication, Cryptography, Identity, Decentralization'
        ],
        correctAnswer: 1,
        explanation: 'ACID guarantees Atomicity (all or nothing), Consistency, Isolation (independent transactions), and Durability (persistence).'
      },
      {
        id: 'q4',
        question: 'In database normalization, which normal form eliminates transitive functional dependencies?',
        options: [
          '1NF',
          '2NF',
          '3NF',
          'BCNF'
        ],
        correctAnswer: 2,
        explanation: 'Third Normal Form (3NF) requires 2NF plus the removal of transitive dependencies (non-prime attributes depending on non-prime attributes).'
      },
      {
        id: 'q5',
        question: 'What is the primary benefit of creating an index on a frequently queried column in PostgreSQL/MySQL?',
        options: [
          'Speeds up table write and insert performance',
          'Significantly accelerates data retrieval and search queries',
          'Encrypts column data on disk automatically',
          'Reduces database disk space consumption'
        ],
        correctAnswer: 1,
        explanation: 'Indexes (usually B-Trees) enable rapid O(log n) lookups instead of scanning the full table sequentially.'
      }
    ]
  },
  {
    id: 'asmt-java',
    title: 'Java & Object-Oriented Programming',
    category: 'Core Computer Science',
    badgeAwarded: 'Java OOP Certified Engineer',
    durationMinutes: 10,
    passingScorePercentage: 70,
    icon: 'Coffee',
    description: 'Test core Java, Polymorphism, Inheritance, Encapsulation, Abstract classes, and Collections.',
    questions: [
      {
        id: 'q1',
        question: 'Which of the following OOP principles is achieved when a subclass provides a specific implementation of a method already defined in its superclass?',
        options: [
          'Method Overloading',
          'Method Overriding (Runtime Polymorphism)',
          'Data Encapsulation',
          'Multiple Inheritance'
        ],
        correctAnswer: 1,
        explanation: 'Method overriding occurs at runtime when a subclass replaces or augments a superclass method using the same signature.'
      },
      {
        id: 'q2',
        question: 'Can you instantiate an abstract class directly using the `new` keyword in Java?',
        options: [
          'Yes, anytime',
          'No, abstract classes cannot be directly instantiated',
          'Yes, but only if all methods are static',
          'Yes, if it contains a private constructor'
        ],
        correctAnswer: 1,
        explanation: 'Abstract classes cannot be instantiated with `new`. They are blueprints designed to be extended by concrete subclasses.'
      },
      {
        id: 'q3',
        question: 'What is the difference between `==` and `.equals()` when comparing two String objects in Java?',
        options: [
          '`==` compares values; `.equals()` compares memory references',
          '`==` compares memory references; `.equals()` compares character content/values',
          'They perform the exact same comparison',
          '`==` is case-insensitive while `.equals()` is case-sensitive'
        ],
        correctAnswer: 1,
        explanation: '`==` checks reference equality (memory location), whereas `.equals()` in `String` is overridden to compare string values.'
      },
      {
        id: 'q4',
        question: 'Which Java Collections interface prevents duplicate elements and does not guarantee insertion order by default?',
        options: [
          'List',
          'Set (e.g. HashSet)',
          'Queue',
          'ArrayList'
        ],
        correctAnswer: 1,
        explanation: '`HashSet` implements the `Set` interface which disallows duplicates and does not guarantee order.'
      },
      {
        id: 'q5',
        question: 'Why is the `main` method in Java declared as `public static void main(String[] args)`?',
        options: [
          'So the JVM can invoke it without instantiating an instance of the class first',
          'To ensure it cannot be executed outside of localhost',
          'Because all Java methods must be static',
          'To prevent garbage collection from cleaning memory'
        ],
        correctAnswer: 0,
        explanation: '`static` allows the Java Virtual Machine (JVM) to invoke `main()` as the entry point before any class object is created.'
      }
    ]
  }
];
