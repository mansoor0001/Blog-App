# Blog-App

📰 Blog App — MERN Stack

This is a full-featured blog application built using the MERN stack — MongoDB, Express.js, React, and Node.js.

The platform allows users to read blog posts, leave comments, and engage with content in a clean and responsive UI. However, blog creation, editing, deletion, and access to the admin dashboard are restricted to the admin user only.

🔐 Role-Based Access

Admin:

Create, edit, and delete blogs

Access admin dashboard

Manage comments

Regular Users:

View all published blogs

Comment on posts (with or without authentication, depending on setup)

No access to dashboard or post management

🚀 Key Features

Secure JWT-based authentication

Role-based permissions (admin vs general user)

Responsive React UI

RESTful API with Express.js

Real-time form validation and toast notifications

Fully modular code structure for scalability

📦 Tech Stack

Frontend: React, Tailwind CSS, React Router

Backend: Node.js, Express.js

Database: MongoDB (with Mongoose)

Auth: JWT (JSON Web Tokens)

State Management: React Context API

HTTP Requests: Axios