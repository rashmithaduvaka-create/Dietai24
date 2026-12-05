# Use the same authentication system as services/auth.py
from services.auth import (
    auth_bp,
    UserDict,
    current_user,
    login_required,
    check_login,
    register_user,
    login_user,
    logout_user,
    log_in,
    log_out,
    safe_next,
)