
# 📚 Book Finder App

## Overview

**Book Finder** is a web application built with **React** (frontend) and **Express** (backend) that allows users to search for books seamlessly. The app is designed with the user persona **Alex**, a college student, in mind. Alex wants a quick, intuitive, and reliable way to find books, view details, and explore different options.

If a book is not found in the **Open Library API**, the app searches Google and returns relevant results.

---

## User Persona

* **Name:** Alex
* **Occupation:** College Student
* **Need:** Alex wants to search books efficiently and get detailed information including title, author, cover, and more.

---

## Features

* Search for books by title using the **Open Library API**.
* Display book details including cover, author, and publish year.
* Fallback to **Google Search** if the book is not found in Open Library.
* Responsive and user-friendly interface.
* Add books to favorites (optional).

---

## Tech Stack

* **Frontend:** React, HTML, CSS, JavaScript
* **Backend:** Express.js, Node.js
* **APIs:** Open Library Search API, Google Search (fallback)

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/book-finder.git
   ```
2. Navigate to the project folder:

   ```bash
   cd book-finder
   ```
3. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```
4. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```
5. Start the backend server:

   ```bash
   npm start
   ```
6. Start the frontend app:

   ```bash
   npm start
   ```
7. Open [http://localhost:3000](http://localhost:3000) to use the app.

---

## API Reference

* **Open Library API:**

  ```text
  https://openlibrary.org/search.json?title={bookTitle}
  ```
* **Google Search (fallback)** is used when Open Library does not return results.

---



## Future Improvements

* User authentication and personalized book lists
* Advanced filtering by genre, author, or publication year
* Integration with more book APIs for wider coverage


