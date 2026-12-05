"""
HTML pages for the AI Food Calorie Counter.
Login and registration pages are disabled.
The homepage opens directly in guest mode.
"""

from flask import (
    Blueprint,
    abort,
    current_app,
    redirect,
    render_template,
    send_from_directory,
    url_for,
)

from database import db
from services import auth
from services.auth import current_user
from services.calorie_calculator import SERVING_UNITS

pages_bp = Blueprint("pages", __name__)


@pages_bp.app_context_processor
def inject_user():
    """Make current_user available in every template."""
    return {"current_user": auth.current_user()}


@pages_bp.get("/")
def index():
    return render_template(
        "index.html",
        meal_types=db.MEAL_TYPES,
        serving_units=SERVING_UNITS,
    )


@pages_bp.get("/dashboard")
def dashboard():
    return render_template(
        "dashboard.html",
        meal_types=db.MEAL_TYPES,
    )


@pages_bp.get("/history")
def history():
    return render_template(
        "history.html",
        meal_types=db.MEAL_TYPES,
    )


@pages_bp.get("/foods")
def foods():
    return render_template(
        "foods.html",
        serving_units=SERVING_UNITS,
    )


@pages_bp.get("/uploads/<name>")
def uploaded_photo(name):
    """Serve a photo only to its owning guest or user."""
    user = current_user()

    if not user:
        abort(404)

    if not db.user_owns_image(
        user["id"],
        f"uploads/{name}",
    ):
        abort(404)

    return send_from_directory(
        current_app.config["UPLOAD_FOLDER"],
        name,
    )


@pages_bp.route("/login", methods=["GET", "POST"])
def login():
    """Login page disabled."""
    return redirect(url_for("pages.index"))


@pages_bp.route("/register", methods=["GET", "POST"])
def register():
    """Registration page disabled."""
    return redirect(url_for("pages.index"))


@pages_bp.post("/logout")
def logout():
    """Return to the homepage after logout."""
    auth.log_out()
    return redirect(url_for("pages.index"))