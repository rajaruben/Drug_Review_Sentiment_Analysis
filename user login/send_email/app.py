from flask import Flask, render_template, request, redirect, url_for
from email.message import EmailMessage
import ssl
import smtplib
import random
import string
import openpyxl
import os

app = Flask(__name__)

def generate_username():
    # Generate a random username using lowercase letters and digits
    username = ''.join(random.choices(string.ascii_lowercase + string.digits, k=8))
    return username

def generate_password():
    # Generate a random password using uppercase letters, lowercase letters, and digits
    password = ''.join(random.choices(string.ascii_uppercase + string.ascii_lowercase + string.digits, k=10))
    return password

def save_to_excel(email_receiver, username, password):
    # Check if the Excel file exists, create it if not
    if not os.path.isfile('user_credentials.xlsx'):
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.append(['Email Receiver', 'Username', 'Password'])
    else:
        wb = openpyxl.load_workbook('user_credentials.xlsx')
        ws = wb.active
    # Append data to Excel file
    ws.append([email_receiver, username, password])
    wb.save('user_credentials.xlsx')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/send_email', methods=['POST'])
def send_email():
    try:
        email_sender = 'projectdrug07@gmail.com'
        email_password = 'chyf daad iupb rled'
        email_receiver = request.form['email_receiver']
        print(email_receiver)  # Printing the email receiver
        subject = 'Crediential to sign to Health-chatbot'
        username = generate_username()
        password = generate_password()

        # Extract name from email address
        name = email_receiver.split('@')[0]

        em = EmailMessage()
        em['Subject'] = subject
        em['From'] = email_sender
        em['To'] = email_receiver
        # Include recipient's name in the email content
        em.set_content(f"Hi {name},\n\nHere are your credentials:\n\nUsername: {username}\nPassword: {password}\n\nThanks a lot.")

        # Save data to Excel file
        save_to_excel(email_receiver, username, password)

        contxt = ssl.create_default_context()
        with smtplib.SMTP_SSL('smtp.gmail.com', 465, context=contxt) as smtp:
            smtp.login(email_sender, email_password)
            smtp.sendmail(email_sender, email_receiver, em.as_string())

        return redirect(url_for('index'))

    except Exception as e:
        return f"An error occurred: {str(e)}"

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5001, debug=True)
