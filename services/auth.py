@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    user = check_login(email, password)

    if not user:
        return jsonify(
            success=False,
            error="Invalid email or password"
        ), 401

    session.clear()
    login_user(user)

    return jsonify(
        success=True,
        message="Login successful"
    )


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify(
            success=False,
            error="Name, email and password are required"
        ), 400

    if len(password) < 8:
        return jsonify(
            success=False,
            error="Password must contain at least 8 characters"
        ), 400

    try:
        user = register_user(name, email, password)
    except Exception:
        return jsonify(
            success=False,
            error="Registration failed. The email may already exist."
        ), 400

    if not user:
        return jsonify(
            success=False,
            error="Could not create account"
        ), 400

    session.clear()
    login_user(user)

    return jsonify(
        success=True,
        message="Registration successful"
    ), 201


@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()

    return jsonify(
        success=True,
        message="Logged out successfully"
    )