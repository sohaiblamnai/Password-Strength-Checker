📌 Project Overview

This project is a Password Strength Checker developed using HTML, CSS, and JavaScript.

It was created as part of my cybersecurity learning journey to better understand password validation mechanisms and how to design a secure evaluation algorithm using JavaScript.

The application analyzes a user’s password and classifies it as:

Weak

Medium

Strong

🎯 Project Objective

The main objective of this project is to:

Understand password security principles

Implement a structured validation algorithm

Analyze character distribution in a string

Apply logical conditions to simulate real-world password strength validation

This project reflects my interest in cybersecurity and secure authentication systems.

⚙️ Technical Implementation

The algorithm performs the following checks:

Detects lowercase letters

Detects uppercase letters

Detects numeric characters

Detects special characters

Evaluates total password length

The classification is based on a robust conditional logic system that evaluates:

Character diversity

Length thresholds

Presence or absence of all required character categories

Single-type character weaknesses

The logic ensures that passwords composed of only one character type are automatically classified as weak, while stronger classifications require both sufficient length and character diversity.

🔐 Security Logic

Weak:

Less than 8 characters

Or contains only one type of character

Medium:

Between 8–11 characters

Contains multiple character types but not all

Strong:

12+ characters

Contains lowercase, uppercase, numbers, and special characters

This logic simulates real-world password validation strategies used in authentication systems.

🛠 Technologies Used

HTML

CSS

JavaScript (core algorithm and validation logic)

📚 Skills Demonstrated

Algorithm design

Logical condition structuring

String analysis in JavaScript

Character encoding understanding (ASCII usage)

Security-oriented thinking

Structured problem-solving
