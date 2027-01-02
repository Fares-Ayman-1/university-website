import type { Relation } from "../relational";

/*
 * Two relation instances from the course book (Databases I, Prof. Karam Gouda), used by
 * databases lecture 3 (03-relational-algebra-sql.mdx), with the page's Arabic headers.
 */

/** Movies, Fig. 3.1. producerC# is written producerC because attribute names here are plain identifiers. */
export const MOVIES: Relation = {
  name: "Movies",
  attributes: [
    { name: "title", type: "string", label: { en: "Title", ar: "العنوان" } },
    { name: "year", type: "number", label: { en: "Year", ar: "السنة" } },
    { name: "length", type: "number", label: { en: "Length (minutes)", ar: "المدة (بالدقائق)" } },
    { name: "genre", type: "string", label: { en: "Genre", ar: "النوع" } },
    { name: "studioName", type: "string", label: { en: "Studio name", ar: "اسم الاستوديو" } },
    { name: "producerC", type: "number", label: { en: "Producer number", ar: "رقم المنتج" } },
  ],
  rows: [
    { title: "Star Wars", year: 1977, length: 124, genre: "sciFi", studioName: "Fox", producerC: 12345 },
    { title: "Galaxy Quest", year: 1999, length: 104, genre: "comedy", studioName: "DreamWorks", producerC: 67890 },
    { title: "Wayne's World", year: 1992, length: 95, genre: "comedy", studioName: "Paramount", producerC: 99999 },
  ],
};

/** Students, Fig. 2.1. */
export const STUDENTS: Relation = {
  name: "Students",
  attributes: [
    { name: "sid", type: "string", label: { en: "Student ID", ar: "رقم الطالب" } },
    { name: "name", type: "string", label: { en: "Name", ar: "الاسم" } },
    { name: "login", type: "string", label: { en: "Login", ar: "اسم الدخول" } },
    { name: "age", type: "number", label: { en: "Age", ar: "العمر" } },
    { name: "gpa", type: "number", label: { en: "GPA", ar: "المعدل" } },
  ],
  rows: [
    { sid: "50000", name: "Dave", login: "dave@cs", age: 19, gpa: 3.3 },
    { sid: "53666", name: "Jones", login: "jones@cs", age: 18, gpa: 3.4 },
    { sid: "53688", name: "Smith", login: "smith@ee", age: 18, gpa: 3.2 },
    { sid: "53650", name: "Smith", login: "smith@math", age: 19, gpa: 3.8 },
    { sid: "53831", name: "Madayan", login: "madayan@music", age: 11, gpa: 1.8 },
    { sid: "53832", name: "Guldu", login: "guldu@music", age: 12, gpa: 2.0 },
  ],
};
