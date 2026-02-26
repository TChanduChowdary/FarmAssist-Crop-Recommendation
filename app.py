from flask import Flask, render_template, request, redirect, url_for, send_from_directory
import pickle
import numpy as np

app = Flask(__name__)

# Load trained model
model = pickle.load(open("model.pkl", "rb"))

# Yield increase mapping
yield_gain_map = {
    "rice": 15,
    "maize": 12,
    "cotton": 14,
    "wheat": 11,
    "sugarcane": 13,
    "millet": 10,
    "pigeonpeas": 12,
    "chickpea": 9
}


@app.route('/')
def root():
    return redirect(url_for('auth'))


@app.route('/predict', methods=["GET", "POST"])
def predict():
    result1 = ""
    result2 = ""
    result3 = ""
    thank_you = False
    user = request.args.get('user') or request.form.get('user') or ''

    if request.method == "POST":
        try:
            # Get input values
            N = float(request.form.get("N", 0))
            P = float(request.form.get("P", 0))
            K = float(request.form.get("K", 0))
            temperature = float(request.form.get("temp", 0))
            humidity = float(request.form.get("humidity", 0))
            ph = float(request.form.get("ph", 0))
            rainfall = float(request.form.get("rainfall", 0))

            # Prepare data (must match training features)
            data = np.array([[N, P, K, temperature, humidity, ph, rainfall]])

            # Predict probabilities
            probs = model.predict_proba(data)[0]

            # Get top 2 predictions
            top2 = probs.argsort()[-2:][::-1]

            crop1 = model.classes_[top2[0]]
            crop2 = model.classes_[top2[1]]

            # Get expected yield increase
            yield_gain = yield_gain_map.get(crop1.lower(), 10)

            result1 = "Best Crop: " + crop1
            result2 = "Intercrop Suggestion: " + crop2
            result3 = "Expected Yield Increase: " + str(yield_gain) + "%"

            thank_you = True

        except Exception as e:
            result1 = "Error: " + str(e)

    return render_template(
        "index.html",
        r1=result1,
        r2=result2,
        r3=result3,
        user=user,
        thank_you=thank_you
    )


@app.route('/auth')
def auth():
    return render_template('auth.html')


@app.route('/welcome.html')
def welcome_page():
    return render_template('welcome.html')


@app.route('/account')
def account():
    return render_template('account.html')


@app.route('/contact')
def contact():
    return render_template('contact.html')


@app.route('/logo.jpeg')
def logo_image():
    try:
        return send_from_directory(app.root_path, 'logo.jpeg')
    except Exception:
        return send_from_directory(app.root_path + '/templates', 'logo.jpeg')


if __name__ == "__main__":
    app.run(debug=True)
