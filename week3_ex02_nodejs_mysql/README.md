# TechVibe Node.js & MySQL Database Layer

This project implements a backend database layer for TechVibe using Node.js and MySQL (`mysql2/promise`). It sets up connection pooling, table schemas, seed data, and individual model files for performing full asynchronous CRUD operations on products and employees.

## Project Structure

```text
week3_ex02_nodejs_mysql/
├── config/
│   └── db.js                 # MySQL connection pool configuration (Port 3307)
├── models/
│   ├── employeeModel.js      # CRUD query functions for employees
│   └── productModel.js       # CRUD query functions for products
├── .env                      # Local environment variables (Not committed)
├── .env.example              # Template for environment variables
├── .gitignore                # Git ignore rule file
├── index.js                  # Main test script to verify model methods
├── package.json              # Project dependencies and metadata
├── seed.js                   # Database populator script with SA sample data
└── setup.sql                 # Database and table setup script
```
