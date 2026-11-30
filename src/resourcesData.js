export const rcats = ['Syllabus', 'Roadmaps', 'Cheat Sheets', 'Software & Tools', 'Career']
const r = (id, t, cat, d, fmt) => ({ id, t, cat, d, fmt })
export const resources = [
  r(1, 'Exam Pattern & Marking Scheme', rcats[0], 'How theory, practical and sessional marks are divided in BTEUP / UPBTE exams.', 'PDF'),
  r(2, 'Credit & Semester Structure', rcats[0], 'Subject list and credits for all six semesters of CSE and IT.', 'PDF'),
  r(3, 'Web Developer Roadmap', rcats[1], 'A step-by-step path from HTML and CSS to JavaScript, React and deployment.', 'Guide'),
  r(4, 'Python & Data Roadmap', rcats[1], 'Learn Python, SQL and data basics in a sensible order.', 'Guide'),
  r(5, 'Cyber Security Beginner Roadmap', rcats[1], 'Networking, Linux and security fundamentals to start with.', 'Guide'),
  r(6, 'C Programming Cheat Sheet', rcats[2], 'Syntax, operators, loops, arrays, pointers and functions on two pages.', 'PDF'),
  r(7, 'SQL Commands Cheat Sheet', rcats[2], 'DDL, DML and joins with one-line examples for DBMS practicals.', 'PDF'),
  r(8, 'Git & GitHub Basics', rcats[2], 'The ten commands you need for your first project and pull request.', 'PDF'),
  r(9, 'VS Code Setup Guide', rcats[3], 'Install VS Code with the extensions that help in C, Python and web work.', 'Guide'),
  r(10, 'C Compiler Setup Guide', rcats[3], 'Install a C compiler on Windows and run your first program.', 'Guide'),
  r(11, 'Resume Template for Diploma Students', rcats[4], 'A clean one-page resume for freshers, with sample project and skills sections.', 'Template'),
  r(12, 'Internship & Placement Guide', rcats[4], 'What recruiters look for, how to apply and how to prepare for interviews.', 'Guide'),
]
