export const types = ['Subject-wise MCQ', 'Unit-wise Test', 'Mock Test', 'Previous Year Questions', 'Topic-wise Practice', 'Timed Exam']
const t = (id, name, type, sem, sub, q, mins, diff) => ({ id, name, type, sem, sub, q, mins, diff })
export const tests = [
  t(1, 'Software Engineering – Subject MCQ', types[0], 5, 'Software Engineering', 8, 10, 'Medium'),
  t(2, 'Information Security – Unit 2 Test', types[1], 5, 'Information Security', 6, 8, 'Medium'),
  t(3, 'Semester 5 Mock Test 1', types[2], 5, 'All subjects', 8, 12, 'Hard'),
  t(4, 'Multimedia Technology – PYQ 2024', types[3], 5, 'Multimedia Technology', 5, 6, 'Easy'),
  t(5, 'Data Structures – Stack & Queue', types[4], 3, 'Data Structures', 5, 6, 'Easy'),
  t(6, 'DBMS – SQL Commands', types[4], 3, 'Database Management', 6, 7, 'Medium'),
  t(7, 'Operating Systems – Timed Exam', types[5], 4, 'Operating Systems', 8, 8, 'Hard'),
  t(8, 'Computer Networks – Subject MCQ', types[0], 4, 'Computer Networks', 7, 9, 'Medium'),
  t(9, 'Semester 3 Mock Test 1', types[2], 3, 'All subjects', 8, 12, 'Hard'),
  t(10, 'Computer Organization – Unit 1 Test', types[1], 5, 'Computer Organization', 5, 6, 'Easy'),
]
export const testSubjects = [...new Set(tests.map((x) => x.sub))].filter((s) => s !== 'All subjects').sort()
// Sample question bank (placeholder). Every test uses the first `q` questions.
export const bank = [
  { q: 'Which SDLC model has no feedback between its phases?', o: ['Waterfall', 'Spiral', 'Agile', 'Prototype'], a: 0, e: 'In the Waterfall model each phase finishes before the next begins, so there is no feedback loop.' },
  { q: 'Which of these is a symmetric-key encryption algorithm?', o: ['RSA', 'AES', 'ECC', 'Diffie-Hellman'], a: 1, e: 'AES uses the same key to encrypt and decrypt. RSA, ECC and Diffie-Hellman are asymmetric or key-exchange schemes.' },
  { q: 'Which register holds the address of the next instruction to execute?', o: ['Accumulator', 'Instruction Register', 'Program Counter', 'Stack Pointer'], a: 2, e: 'The Program Counter always points to the next instruction to fetch.' },
  { q: 'Which data structure follows the LIFO principle?', o: ['Queue', 'Stack', 'Linked list', 'Tree'], a: 1, e: 'A stack removes the most recently added item first (Last In, First Out).' },
  { q: 'Which SQL command removes all rows from a table without deleting the table?', o: ['DROP', 'REMOVE', 'TRUNCATE', 'CLEAR'], a: 2, e: 'TRUNCATE empties the table and keeps its structure. DROP deletes the table itself.' },
  { q: 'Which OSI layer is responsible for routing packets?', o: ['Data Link', 'Transport', 'Session', 'Network'], a: 3, e: 'The Network layer handles logical addressing and routing.' },
  { q: 'Which image format uses lossless compression?', o: ['JPEG', 'PNG', 'MP3', 'MPEG'], a: 1, e: 'PNG keeps every pixel intact. JPEG is lossy.' },
  { q: 'Which CPU scheduling algorithm gives the minimum average waiting time?', o: ['FCFS', 'Round Robin', 'SJF', 'Priority'], a: 2, e: 'Shortest Job First is provably optimal for average waiting time.' },
]
