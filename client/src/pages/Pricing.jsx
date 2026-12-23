import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from 'motion/react'
import { useDispatch, useSelector } from "react-redux"
import {
  createRazorpayOrder,
  getCurrentUser,
  verifyRazorpayPayment,
} from "../services/api"


function Pricing() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { userData } = useSelector((state) => state.user)
  const [selectedPrice, setSelectedPrice]=useState(null)
  const [paying, setPaying]=useState(false)
  const [payingAmount, setpayingAmoun]=useState(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const handlePaying = async (amount) => {
    try {
      setErrorMessage("")
      setSuccessMessage("")
      setpayingAmoun(amount)
      setPaying(true)

      if (!window.Razorpay) {
        throw new Error("Razorpay checkout failed to load. Please refresh the page.")
      }

      const amountInPaise = amount * 100
      const order = await createRazorpayOrder({
        amount: amountInPaise,
        currency: "INR",
      })

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "NOTEXA",
        description: "Buy Credits",
        order_id: order.order_id,
        prefill: {
          name: userData?.name || "",
          email: userData?.email || "",
        },
        handler: async (response) => {
          try {
            const verification = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              amount: order.amount,
            })

            if (verification?.success) {
              await getCurrentUser(dispatch)
              setSuccessMessage(
                `Payment successful! ${
                  verification.creditsAdded
                    ? `${verification.creditsAdded} credits added to your account.`
                    : "Your credits have been updated."
                }`
              )
            } else {
              setErrorMessage(verification?.message || "Payment verification failed.")
            }
          } catch (err) {
            setErrorMessage(
              err?.response?.data?.message ||
                err?.message ||
                "Payment verification failed."
            )
          } finally {
            setPaying(false)
            setpayingAmoun(null)
          }
        },
        modal: {
          ondismiss: () => {
            setPaying(false)
            setpayingAmoun(null)
            setErrorMessage("Payment cancelled.")
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.on("payment.failed", (response) => {
        setPaying(false)
        setpayingAmoun(null)
        setErrorMessage(
          response?.error?.description || "Payment failed. Please try again."
        )
      })
      rzp.open()
    } catch (error) {
      setPaying(false)
      setpayingAmoun(null)
      setErrorMessage(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to initiate payment."
      )
    }
  }

  return (
    <div className=" min-h-screen bg-notexa-premium px-6 py-10 relative ">
      <button onClick={()=>navigate("/")} className="flex items-center gap-2 text-white hover:text-black mb-6">
        ⬅️ Back
      </button>

      <motion.div 
      initial={{ opacity: 0, y: -10 }}
     animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 1.5 }}
     className="text-center mb-10">
     <h1 className="text-3xl font-bold text-white">
     Buy Credits
     </h1>
     <p className=" text-gray-300 mt-2">
     Choose a plan that fits your study needs
     </p>
      </motion.div>

      {errorMessage && (
        <div className="max-w-5xl mx-auto mb-6 rounded-xl bg-red-500/15 border border-red-400/40 px-4 py-3 text-sm text-red-200 text-center">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="max-w-5xl mx-auto mb-6 rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 text-sm text-emerald-200 text-center">
          {successMessage}
        </div>
      )}

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6  ">
        <PricingCard
          title="Starter"
          price="₹100"
          amount={100}
          credits="50 Credits"
          description="Perfect for quick revisions"
          features={[
            "AI notes for quick topics",
            "Concise exam-ready summaries",
            "Basic diagrams & charts",
            "Standard generation speed"
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />

        <PricingCard
          popular
          title="Popular"
          price="₹200"
          amount={200}
          credits="120 Credits"
          description="Best value for students"
          features={[
            "AI notes for full chapters",
            "Detailed exam-focused answers",
            "Diagrams, flowcharts & charts",
            "Faster generation speed"
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />

        <PricingCard
          title="Pro Learner"
          price="₹500"
          amount={500}
          credits="300 Credits"
          description="Best for serious exam preparation"
          features={[
            "AI notes for entire syllabus",
            "Comprehensive long & short answers",
            "Advanced diagrams, charts & math",
            "Priority generation speed"
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />


      </div>
    </div>
  )
}

function PricingCard({
  title,
  price,
  amount,
  credits,
  description,
  features,
  popular,
  selectedPrice,
  setSelectedPrice,
  onBuy,
  paying,
  payingAmount
}){

  const isSelected = selectedPrice === amount;
  const isPayingThisCard = paying && payingAmount === amount;

return(
  <motion.div
    whileHover={{ y: -4 }}
    onClick={() => setSelectedPrice(amount)}
    className={`relative rounded-2xl p-6 bg-linear-to-br from-slate-200 via-gray-200 to-indigo-200/80 border transition-all cursor-pointer ${
      isSelected
        ? "border-black shadow-xl"
        : popular
        ? "border-indigo-500 shadow-lg"
        : "border-gray-200 shadow-sm"
    }`}
  >
   {popular && !isSelected && <span className=" absolute top-4 right-4 text-xs px-2 py-1 rounded bg-indigo-600 text-white">
      Popular
    </span>}

    {isSelected && <span className=" absolute top-4 right-4 text-xs px-2 py-1 rounded bg-indigo-600 text-white">
    Selected
    </span>}


    <h2 className="text-xl font-bold text-gray-900">{title}</h2>
    <p className="text-sm text-gray-500 mt-1">{description}</p>

    <div className="mt-4">
      <p className="text-3xl font-bold text-gray-900">
        {price}
      </p>

      <p className="text-sm font-medium text-indigo-600 mt-1">
        {credits}
      </p>
    </div>

    <button
      disabled={isPayingThisCard}
      onClick={(e) => {
        e.stopPropagation();
        onBuy(amount);
      }}
      className={`mt-5 w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all cursor-pointer ${
        isPayingThisCard
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : isSelected
          ? "bg-black text-white hover:bg-gray-800"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
    >
      {isPayingThisCard ? "Processing..." : "Buy Credits"}
    </button>

    <ul className="mt-6 space-y-2.5 text-sm text-gray-600">
      {features?.map((f, i) => (
        <li key={i} className="flex items-center gap-2">
          <span>✅</span>
          <span>{f}</span>
        </li>
      ))}
    </ul>



  </motion.div>
)
}
export default Pricing