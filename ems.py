from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# Database connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Punyatwaya@1234",
    database="employee_db"
)

cursor = db.cursor()

# Add Employee
@app.route('/add', methods=['POST'])
def add_employee():
    data = request.get_json()
    
    name = data['name']
    email = data['email']
    department = data['department']
    salary = data['salary']

    sql = "INSERT INTO employees (name,email,department,salary) VALUES (%s,%s,%s,%s)"
    val = (name,email,department,salary)

    cursor.execute(sql,val)

    db.commit()

    return {"message":"Employees added successfully"}


# View Employees
@app.route('/employees', methods=['GET'])
def get_employees():
    cursor.execute("SELECT * FROM employees")
    result = cursor.fetchall()

    employees = []
    for row in result:
        employees.append({
            "id": row[0],
            "name": row[1],
            "email": row[2],
            "department": row[3],
            "salary": row[4]
        })

    return jsonify(employees)


# Delete Employee
@app.route('/delete/<int:id>', methods=['DELETE'])
def delete_employee(id):
    sql = "DELETE FROM employees WHERE id=%s"
    cursor.execute(sql,(id,))
    db.commit()

    return jsonify({"message":"Employee deleted"})


# Update Employee
@app.route('/update/<int:id>', methods=['PUT'])
def update_employee(id):
    data = request.get_json()
    print(data)
    name = data['name']
    email = data['email']
    department = data['department']
    salary = data['salary']

    sql = "UPDATE employees SET name=%s,email=%s,department=%s,salary=%s WHERE id=%s"
    val = (name,email,department,salary,id)

    cursor.execute(sql,val)
    db.commit()

    return jsonify({"message":"Employee updated"})

if __name__ == '__main__':
    app.run(debug=True)    


