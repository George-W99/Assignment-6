import mysql from "mysql2";

// ======= 1. Database Connection ==========

const databaseConnection = () => {
  return mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "Assignment_6",
  });
};

const db = databaseConnection();
db.connect((err) => {
  err ? console.log(err) : console.log("DB is Connected");
});

// ======= 2. Assignment Task Functions ==========

// Task 1 : Create the required tables
const task1 = () => {
  db.query(
    `CREATE TABLE IF NOT EXISTS suppliers (
	supplierID int AUTO_INCREMENT PRIMARY KEY,
    supplierName varchar(255),
	contactNumber varchar(255)
)`,
    (err, result) => {
      if (err) {
        return console.log("Error creating suppliers:", err);
      } else {
        console.log("Suppliers table created");
      }
    }
  );
  db.query(
    `CREATE TABLE IF NOT EXISTS Products (
	productID int AUTO_INCREMENT PRIMARY KEY,
    productName varchar(255),
    price decimal(10,2),
    stockQuantity int,
    supplierID int,
    
    CONSTRAINT FK_P_S FOREIGN KEY (supplierID) REFERENCES suppliers(supplierID)
)

`,
    (err, result) => {
      if (err) {
        return console.log("Error creating Products:", err);
      } else {
        console.log("Products table created");
      }
    }
  );
  db.query(
    `CREATE TABLE IF NOT EXISTS sales (
	saleID int PRIMARY KEY AUTO_INCREMENT,
    productID int,
    quantitySold int,
    saleDate date,

    CONSTRAINT FK_SS_P FOREIGN KEY (productID) REFERENCES products(productID)
)`,
    (err, result) => {
      if (err) {
        return console.log("Error creating sales:", err);
      } else {
        console.log("Sales table created");
      }
    }
  );
};

// Task 2 : Add a column “Category”
const task2 = () => {
  db.query(`ALTER TABLE Products ADD category varchar(255)`, (err, result) => {
    if (err) {
      console.log("Error Adding cloumn", err);
    } else {
      console.log("Added Category column");
    }
  });
};

// Task 3 :Remove the “Category”
const task3 = () => {
  db.query(`ALTER TABLE Products DROP category `, (err, result) => {
    if (err) {
      console.log("Error Removing cloumn", err);
    } else {
      console.log("Category column droped");
    }
  });
};

// Task 4 : Change “ContactNumber” column
const task4 = () => {
  db.query(
    `ALTER TABLE suppliers MODIFY contactNumber varchar(15)`,
    (err, result) => {
      if (err) {
        console.log("Error Modifying cloumn", err);
      } else {
        console.log("contactNumber column Modifed");
      }
    }
  );
};

// Task 5 : Add a NOT NULL constraint to ProductName.
const task5 = () => {
  db.query(
    `ALTER TABLE products MODIFY productName varchar(255) Not NULL`,
    (err, result) => {
      if (err) {
        console.log("Error Modifying cloumn", err);
      } else {
        console.log("productName column Modifed");
      }
    }
  );
};

// Task 6 : Perform Basic Inserts
const task6 = () => {
  db.query(
    `INSERT INTO suppliers (supplierName, contactNumber) VALUES ('FreshFoods', '01001234567')`,
    (err, result) => {
      if (err) {
        console.log("Error inserting supplier:", err);
      } else {
        console.log("Supplier 'FreshFoods' added");

        db.query(
          `INSERT INTO products (productName, price, stockQuantity, supplierID) VALUES 
          ('Milk', 15.00, 50, 1),
          ('Bread', 10.00, 30, 1),
          ('Eggs', 20.00, 40, 1)`,
          (err, result) => {
            if (err) {
              console.log("Error inserting products:", err);
            } else {
              console.log("Products added");

              db.query(
                `INSERT INTO sales (productID, quantitySold, saleDate) 
                VALUES ((SELECT productID FROM products WHERE productName = 'Milk'), 2, '2025-05-20')`,
                (err, result) => {
                  if (err) {
                    console.log("Error inserting sale:", err);
                  } else {
                    console.log("Sale record added");
                  }
                }
              );
            }
          }
        );
      }
    }
  );
};

// Task 7 : Update the price of 'Bread'
const task7 = () => {
  db.query(
    `UPDATE products SET price = 25.00 WHERE productName = 'Bread'`,
    (err, result) => {
      if (err) {
        console.log("Error updating price:", err);
      } else {
        console.log("Price of 'Bread' updated");
      }
    }
  );
};

// Task 8 : Delete the product 'Eggs'
const task8 = () => {
  db.query(`DELETE FROM products WHERE productName = 'Eggs'`, (err, result) => {
    if (err) {
      console.log("Error deleting product:", err);
    } else {
      console.log("Product 'Eggs' deleted");
    }
  });
};

// Task 9 : Retrieve the total quantity sold for each product
const task9 = () => {
  db.query(
    `SELECT productID, SUM(quantitySold) AS TotalSold FROM sales GROUP BY productID`,
    (err, result) => {
      if (err) {
        console.log("Error retrieving total quantity:", err);
      } else {
        console.log("Total quantity sold for each product:");
        console.log(result);
      }
    }
  );
};

// Task 10 : Get the product with the highest stock
const task10 = () => {
  db.query(
    `SELECT * FROM products ORDER BY stockQuantity DESC LIMIT 1`,
    (err, result) => {
      if (err) {
        console.log("Error retrieving highest stock product:", err);
      } else {
        console.log("Product with the highest stock:");
        console.log(result);
      }
    }
  );
};

// Task 11 : Find suppliers with names starting with 'F'
const task11 = () => {
  db.query(
    `SELECT * FROM suppliers WHERE supplierName LIKE 'F%'`,
    (err, result) => {
      if (err) {
        console.log("Error finding suppliers:", err);
      } else {
        console.log("Suppliers starting with 'F':");
        console.log(result);
      }
    }
  );
};

// Task 12 : Show all products that have never been sold
const task12 = () => {
  db.query(
    `SELECT * FROM products WHERE productID NOT IN (SELECT productID FROM sales)`,
    (err, result) => {
      if (err) {
        console.log("Error retrieving unsold products:", err);
      } else {
        console.log("Products that have never been sold:");
        console.log(result);
      }
    }
  );
};

// Task 13 : Get all sales along with product name and sale date
const task13 = () => {
  db.query(
    `SELECT sales.saleID, products.productName, sales.saleDate 
     FROM sales 
     JOIN products ON sales.productID = products.productID`,
    (err, result) => {
      if (err) {
        console.log("Error retrieving sales data:", err);
      } else {
        console.log("Sales with product names and dates:");
        console.log(result);
      }
    }
  );
};

// Task 14 : Create user and give SELECT, INSERT, UPDATE permissions
const task14 = () => {
  db.query(`CREATE USER 'store_manager'@'localhost'`, (err, result) => {
    if (err) {
      console.log("Error creating user:", err);
    } else {
      console.log("User 'store_manager' created");

      db.query(
        `GRANT SELECT, INSERT, UPDATE ON Assignment_6.* TO 'store_manager'@'localhost'`,
        (err, result) => {
          if (err) {
            console.log("Error granting permissions:", err);
          } else {
            console.log(
              "Permissions SELECT, INSERT, UPDATE granted on all tables"
            );
          }
        }
      );
    }
  });
};

// Task 15 : Revoke UPDATE permission
const task15 = () => {
  db.query(
    `REVOKE UPDATE ON Assignment_6.* FROM 'store_manager'@'localhost'`,
    (err, result) => {
      if (err) {
        console.log("Error revoking permission:", err);
      } else {
        console.log("UPDATE permission revoked from 'store_manager'");
      }
    }
  );
};

// Task 16 : Grant DELETE permission only on the Sales table
const task16 = () => {
  db.query(
    `GRANT DELETE ON Assignment_6.sales TO 'store_manager'@'localhost'`,
    (err, result) => {
      if (err) {
        console.log("Error granting DELETE permission:", err);
      } else {
        console.log(
          "DELETE permission granted on Sales table to 'store_manager'"
        );
      }
    }
  );
};
