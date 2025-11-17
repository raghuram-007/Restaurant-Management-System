
#   Restaurant Management System 

## 🔗 Overview

A fully functional **Restaurant Management Backend** built using **Django REST Framework**, designed to handle menu operations, reservations, table management, order workflows, and automated inventory updates.

This backend project was created as part of the **CodeAlpha Internship** to simulate real-world backend development with clean API architecture and relational models.




# 🚀 Features

### ✅ **Menu Management**
- Add, update, view, and delete menu items  
- Track price, category, availability  

### 🪑 **Table Management**
- Track table availability  
- Manage seating capacity  
- Automatic status updates when orders are placed  

### 📅 **Reservation System**
- Reserve tables  
- Prevent double-booking  
- Auto-check table availability  

### 📦 **Inventory Management**
- Auto-decrease stock when orders are placed  
- Low stock alerts  
- CRUD for inventory items  

### 🧾 **Order Processing Workflow**
- Place orders  
- Add multiple items  
- Update order status (Pending → Preparing → Served → Completed)  
- Auto-update inventory  

### 📊 **Reports**
- Daily sales report  
- Best-selling items  
- Low stock inventory report  


## Author

👤 **Author:** Raghu Ram  
🌐 **GitHub:** [raghuram-007](https://github.com/raghuram-007)  



![Author](https://img.shields.io/badge/Author-Raghu%20Ram-blue?style=for-the-badge)
![GitHub](https://img.shields.io/badge/GitHub-raghuram--007-black?style=for-the-badge&logo=github&logoColor=white)

#  Restaurant Management System (Django REST Framework)

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![Django](https://img.shields.io/badge/Django-4.x-green.svg)
![DRF](https://img.shields.io/badge/DRF-API-red.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)
![Status](https://img.shields.io/badge/Status-Active-brightgreen.svg)

## Tech Stack Badges

![Backend](https://img.shields.io/badge/Backend-Django%20REST%20Framework-orange.svg)
![Database](https://img.shields.io/badge/Database-SQLite/MySQL-blueviolet.svg)
![Admin](https://img.shields.io/badge/Admin-Jazzmin-ff69b4.svg)

## Project Quality Badges
![Clean Code](https://img.shields.io/badge/Clean%20Code-Yes-success.svg)
![API Tested](https://img.shields.io/badge/API_Tested-Postman-brightgreen.svg)
# Tech Stack

### **Backend**
- Django  
- Django REST Framework  
- Django ORM  
- Python  

### **Database**
- MySQL / PostgreSQL / SQLite (your choice)

### **Other Tools**
- Jazzmin (Admin UI)  
- DRF Browsable API  
- Postman / Thunder Client for API testing  


## ⚙️ Setup Instructions
## Clone the Repository

git clone https://github.com/raghuram-007/CodeAlpha_Restaurant-Management-System.git

## 2️⃣ Navigate into the project directory

cd  <repo-folder>


## 3️⃣ Create and activate a virtual environment

python -m venv venv

venv\Scripts\activate      # On Windows

source venv/bin/activate   # On macOS/Linux


## 4️⃣ Install dependencies

pip install django


## 5️⃣ Run the application

python manage.py runserver

## Apply migrations

python manage.py makemigrations
python manage.py migrate


## 6️⃣ Open in browser

http://127.0.0.1:5000/

# 🧠 How It Works(API Endpoint)

### 🍽️ Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /menu/ | List menu items |
| POST | /menu/ | Add menu item |
| PUT | /menu/<id>/ | Update item |
| DELETE | /menu/<id>/ | Delete item |

### 🪑 Tables
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tables/ | List tables |
| POST | /tables/ | Add table |

### 📅 Reservations
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /reservations/ | Create reservation |
| GET | /reservations/ | View reservations |

### 🧾 Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /orders/ | Place order |
| PUT | /orders/<id>/ | Update status |
| GET | /orders/ | View orders |

### 📦 Inventory
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /inventory/ | View items |
| PUT | /inventory/<id>/ | Update stock |

## 🙌 Acknowledgements  

Special thanks to CodeAlpha for providing the opportunity to build a real-world backend system and improve API development skills.
