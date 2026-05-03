# NEMO Diving Website

## Description
This project is a simple static website created as a university assignment.

It represents a diving company called NEMO that offers:
- diving courses
- diving trips
- equipment
- rental and service

The website was built using HTML, CSS and JavaScript.

---

## Features
- Main page with hero section and services
- Courses page with course offers
- Trips page with AJAX (data loaded from JSON)
- Gallery with image preview (Lightbox)
- Equipment page (diving gear overview)
- Rental and Service page (table + structured data)
- Contact form with validation (JavaScript)

---

## Technologies
- HTML5
- CSS3
- JavaScript
  - AJAX (fetch JSON)
  - Form validation

---

## How to run the project

1. Download or clone the repository
2. Open the project in WebStorm or VS Code
3. Right-click on **index.html**
4. Click **Open in Browser**

IMPORTANT:
Do NOT open files using double click (file://), because AJAX will not work.

Use:
- WebStorm → Open in Browser  
- OR Live Server  

---

## Project structure

- index.html → main page
- courses.html → courses
- trips.html → trips (AJAX)
- gallery.html → gallery (Lightbox)
- about.html → equipment
- service.html → rental and service
- contact.html → contact form

- css/style.css → all styles
- js/ajax.js → loading data (trips + rental)
- js/form.js → form validation
- js/script.js → UI interactions (navbar, active link)

- data/data.json → trips + rental data
- images/ → images and assets

---

## Notes
- JSON is used for dynamic data loading (trips and rental table)
- JavaScript is shared across multiple pages
- Website is fully static (no backend)

---

## Author
Created by Dominik Taraba  
Paneuropska vysoka skola (PEVS)  
Faculty of Informatics