#2.

# @app.route('/account/<user_id>')
# def get_account(user_id):
#     user = db.query(User).filter_by(id=user_id).first()
#     return jsonify(user.to_dict())

# The main weakness is that the code is in danger of an SQL injection attack 
# as line 5 despite seeming safe has a problem with the paramiter coming directly from the URL 
# with no validation, sanitation or proper type checking.

@app.route('/account/<int:user_id>')
@login_required

def get_account(user_id):
    if current_user.id != user_id and not getattr (current_user, 'is_admin', False):
        abort(403)

    user = db.query(user).filter_by(id=user_id).first()
    if not user:
        abort(404)

        return jsonify({
            "id": user.id,
            "username": user.username,
            "email": user.email
        })