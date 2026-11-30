const r = (id, t, sem, sub, br, l, h, rt, p, o, tag, n) => ({ id, t, sem, sub, br, by: 'SS EFFORT Team', l, h, r: rt, p, o, tag, n })
export const allCourses = [
  r(1, 'Software Engineering Complete Course', 5, 'Software Engineering', 'Both', 48, '12h', 4.8, 499, 999, 'Bestseller', 2400),
  r(2, 'Information Security from Scratch', 5, 'Information Security', 'Both', 36, '9h', 4.7, 399, 799, 'Popular', 1900),
  r(3, 'Data Structures with C', 3, 'Data Structures', 'Both', 52, '14h', 4.9, 599, 1199, 'Complete Course', 3100),
  r(4, 'Multimedia Technology Crash Course', 5, 'Multimedia Technology', 'Both', 24, '6h', 4.6, 299, 599, 'New', 600),
  r(5, 'Computer Organization Made Easy', 5, 'Computer Organization', 'CSE', 30, '8h', 4.5, 349, 699, '', 800),
  r(6, 'C Programming Fundamentals', 1, 'Programming in C', 'Both', 44, '11h', 4.8, 299, 599, 'Bestseller', 4200),
  r(7, 'Python Programming Essentials', 2, 'Python', 'Both', 40, '10h', 4.7, 349, 699, 'Popular', 3500),
  r(8, 'DBMS & SQL Complete', 3, 'Database Management', 'Both', 46, '12h', 4.8, 499, 999, 'Complete Course', 2700),
  r(9, 'Computer Networks Simplified', 4, 'Computer Networks', 'Both', 34, '9h', 4.6, 399, 799, '', 1500),
  r(10, 'Operating Systems Concepts', 4, 'Operating Systems', 'CSE', 38, '10h', 4.7, 449, 899, 'Popular', 1700),
  r(11, 'Web Technologies: HTML, CSS & JS', 4, 'Web Technology', 'IT', 42, '11h', 4.8, 499, 999, 'New', 2200),
  r(12, 'Mini Project & Industry Skills', 6, 'Project Work', 'Both', 28, '7h', 4.7, 599, 1199, 'New', 900),
]
export const subjects = [...new Set(allCourses.map((c) => c.sub))].sort()
