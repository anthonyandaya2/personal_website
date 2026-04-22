from flask import Flask, render_template, request, redirect, url_for, flash, session
from werkzeug.security import generate_password_hash, check_password_hash
import mysql.connector

app = Flask(__name__, template_folder='template', static_folder="static")
app.secret_key = 'supersecretkey'

# --- MySQL Connection ---
db = mysql.connector.connect(
    host="localhost",
    user="root",      # palitan ayon sa MySQL mo
    password="anthonythomasandaya",      # palitan ayon sa MySQL mo
    database="kumpare_portfolio"
)
cursor = db.cursor(dictionary=True)

# --- LOGIN REQUIRED DECORATOR ---
def login_required(f):
    from functools import wraps
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated

# --- ROUTES ---
@app.route('/')
@login_required
def home():
    return render_template('index.html')

@app.route('/about')
@login_required
def about():
    return render_template('about.html')

@app.route('/projects')
@login_required
def projects():
    return render_template('projects.html')

@app.route('/contact', methods=['GET', 'POST'])
@login_required
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        message = request.form.get('message')
        print(f"New message from {name} ({email}): {message}")
        flash("Your message has been sent!", "success")
        return redirect(url_for('contact'))

    return render_template('contact.html')

# --- LOGIN ---
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        
        cursor.execute("SELECT * FROM users WHERE username=%s", (username,))
        user = cursor.fetchone()
        
        if user and check_password_hash(user['password'], password):
            session['user_id'] = user['id']
            session['username'] = user['username']
            return redirect(url_for('home'))
        else:
            flash("Invalid username or password", "danger")
            return redirect(url_for('login'))
    return render_template('login.html')

# --- REGISTER ---
@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        confirm_password = request.form['confirm_password']
        
        if password != confirm_password:
            flash("Passwords do not match", "danger")
            return redirect(url_for('register'))
        
        hashed_password = generate_password_hash(password)
        try:
            cursor.execute("INSERT INTO users (username, password) VALUES (%s, %s)", 
                           (username, hashed_password))
            db.commit()
            flash("Account created! Please log in.", "success")
            return redirect(url_for('login'))
        except mysql.connector.errors.IntegrityError:
            flash("Username already exists", "danger")
            return redirect(url_for('register'))
    
    return render_template('register.html')

# --- LOGOUT ---
@app.route('/logout')
def logout():
    session.clear()
    flash("Logged out successfully", "success")
    return redirect(url_for('login'))

# --- RUN ---
if __name__ == '__main__':
    app.run(debug=True)