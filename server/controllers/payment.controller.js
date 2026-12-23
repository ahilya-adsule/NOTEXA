import crypto from "crypto";
import Razorpay from "razorpay";
import UserModel from "../models/user.model.js";

const CREDIT_PLANS_PAISE = {
  10000: 50,
  20000: 120,
  50000: 300,
};

const getRazorpayInstance = () => {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    const err = new Error("Razorpay credentials are not configured");
    err.statusCode = 500;
    throw err;
  }

  return new Razorpay({ key_id, key_secret });
};

export const createOrder = async (req, res) => {
  try {
    const { amount, currency = "INR", receipt } = req.body;
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      return res.status(400).json({
        message: "Amount must be at least 100 paise",
      });
    }

    const razorpay = getRazorpayInstance();
    const order = await razorpay.orders.create({
      amount: Math.round(numericAmount),
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
    });

    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    const statusCode = error?.statusCode === 401 ? 401 : 500;
    return res.status(statusCode).json({
      message:
        error?.error?.description ||
        error?.message ||
        "Failed to create Razorpay order",
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing required payment verification fields",
      });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(500).json({
        success: false,
        message: "Razorpay secret is not configured",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const expectedBuf = Buffer.from(expectedSignature, "utf8");
    const receivedBuf = Buffer.from(razorpay_signature, "utf8");

    if (
      expectedBuf.length !== receivedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, receivedBuf)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    let creditsAdded = 0;
    const creditsToAdd = CREDIT_PLANS_PAISE[Number(amount)] || 0;

    if (req.userId && creditsToAdd > 0) {
      await UserModel.findByIdAndUpdate(req.userId, {
        $inc: { credits: creditsToAdd },
        $set: { isCreditAvailable: true },
      });
      creditsAdded = creditsToAdd;
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      creditsAdded,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || "Payment verification failed",
    });
  }
};
