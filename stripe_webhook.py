import stripe
from flask import Flask, request, abort
import os

app = Flask(__name__)
stripe.api_key = os.environ["STRIPE_SECRET_KEY"]
ENDPOINT_SECRET = os.environ["STRIPE_WEBHOOK_SECRET"]

@app.route("/billing/webhook", methods=["POST"])
def stripe_webhook():
    payload = request.data
    sig = request.headers.get("Stripe-Signature", "")
    try:
        event = stripe.Webhook.construct_event(payload, sig, ENDPOINT_SECRET)
    except stripe.error.SignatureVerificationError:
        abort(400)

    if event["type"] == "invoice.payment_succeeded":
        handle_payment_succeeded(event["data"]["object"])
    elif event["type"] == "invoice.payment_failed":
        handle_payment_failed(event["data"]["object"])

    return "", 200

def handle_payment_succeeded(invoice: dict) -> None:
    org_id = invoice["metadata"].get("org_id")
    print(f"Payment succeeded for org {org_id}: ${invoice['amount_paid'] / 100:.2f}")

def handle_payment_failed(invoice: dict) -> None:
    org_id = invoice["metadata"].get("org_id")
    print(f"Payment failed for org {org_id}")
