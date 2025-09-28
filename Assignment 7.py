#7.

# @app.route('/reset-password', methods=['POST'])
# def reset_password():
#    email = request.form['email']
#    new_password = request.form['new_password']
#    user = User.query.filter_by(email=email).first()
#    user.password = new_password
#    db.session.commit()
#    return 'Password reset'

# The code has no verification to check if the person Actually owns the account or has the right to reset the password.

import bcrypt

reset_token = secrets.token_urlsafe(32)
expiry = datetime.now() + timedelta(hours=1)

user.reset_token = reset_token
user.reset_token_expiry = expiry

send_reset_email(email, reset_token)

hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
user.password = hashed_password

if not user:
    return "invalid email", 400

if not is_valid_email(email):
    return "invalid email format", 400

if not meets_password_requirements(new_password):
    return "password too weak", 400

if too_many_recent_attempt(email,request.ip):
    return "too many attempts", 429