export const cats = ['Complete Notes', 'Unit-wise Notes', 'Important Questions', 'Previous Year Papers', 'Syllabus PDFs', 'Practical Files', 'Lab Manuals', 'Quick Revision Notes']
const n = (id, t, cat, sem, sub, pages, mb, free = false) => ({ id, t, cat, sem, sub, pages, mb, free })
export const notes = [
  n(1, 'Computer Organization – Complete Notes', cats[0], 5, 'Computer Organization', 86, 4.2),
  n(2, 'Information Security – Unit 1: Security Basics', cats[1], 5, 'Information Security', 22, 1.4, true),
  n(3, 'Information Security – Unit 2: Cryptography', cats[1], 5, 'Information Security', 28, 1.9),
  n(4, 'Software Engineering – Important Questions', cats[2], 5, 'Software Engineering', 28, 1.1, true),
  n(5, 'Multimedia Technology – Previous Year Papers', cats[3], 5, 'Multimedia Technology', 40, 3.0),
  n(6, 'Software Engineering – Syllabus (BTEUP)', cats[4], 5, 'Software Engineering', 6, 0.4, true),
  n(7, 'Data Structures – Complete Notes', cats[0], 3, 'Data Structures', 92, 5.1),
  n(8, 'Data Structures – Lab Manual', cats[6], 3, 'Data Structures', 54, 3.3),
  n(9, 'DBMS – Practical File', cats[5], 3, 'Database Management', 38, 2.2),
  n(10, 'DBMS – Quick Revision Notes', cats[7], 3, 'Database Management', 12, 0.8, true),
  n(11, 'C Programming – Unit-wise Notes', cats[1], 1, 'Programming in C', 48, 2.6),
  n(12, 'C Programming – Lab Manual', cats[6], 1, 'Programming in C', 44, 2.9),
  n(13, 'Python – Practical File', cats[5], 2, 'Python', 36, 2.0),
  n(14, 'Computer Networks – Quick Revision Notes', cats[7], 4, 'Computer Networks', 16, 1.0, true),
  n(15, 'Operating Systems – Previous Year Papers', cats[3], 4, 'Operating Systems', 34, 2.4),
  n(16, 'Web Technology – Important Questions', cats[2], 4, 'Web Technology', 24, 1.3),
]
export const noteSubjects = [...new Set(notes.map((x) => x.sub))].sort()
