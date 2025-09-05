import React, { useState } from "react";
import {
  Smartphone,
  MapPin,
  User,
  CheckCircle,
  IndianRupee,
} from "lucide-react";
import { CartItem } from "../types";
import { SiWhatsapp } from "react-icons/si";
import { googleSheetsService } from "../services/googleSheets";

interface CheckoutViewProps {
  cartItems: CartItem[];
  onOrderComplete: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  onOrderComplete,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [whatsappUpdates, setWhatsappUpdates] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cash">("upi");
  const [upiId, setUpiId] = useState("");
  const [selectedUpiApp, setSelectedUpiApp] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Generate order ID
    const orderId = `ORD-${Date.now()}`;

    // Prepare order data for Google Sheets
    const orderData = {
      orderId,
      customerName: `${formData.firstName} ${formData.lastName}`.trim(),
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
      items: cartItems
        .map((item) => `${item.product.name} (${item.quantity})`)
        .join(", "),
      totalAmount: total,
      paymentMethod:
        paymentMethod === "upi"
          ? selectedUpiApp
            ? `UPI - ${selectedUpiApp}`
            : `UPI - ${upiId}`
          : "Cash on Delivery",
      orderDate: new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      paymentStatus: paymentMethod === "cash" ? "Pending (COD)" : "Paid",
    };
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);

      // Log order to Google Sheets (don't wait for it)
      googleSheetsService.logOrder(orderData).catch(console.error);

      // Complete order after 3 seconds
      setTimeout(() => {
        onOrderComplete();
      }, 3000);
    }, 2000);
  };

  const handleUpiAppSelect = (appName: string, scheme: string) => {
    setSelectedUpiApp(appName);
    // In a real app, you would use deep linking to open the specific UPI app
    // window.location.href = `${scheme}?pa=merchant@upi&pn=Merchant%20Name&mc=1234&tid=ORDER${Date.now()}&tr=ORDER${Date.now()}&tn=Payment%20for%20Order&am=${total.toFixed(2)}&cu=INR`;
  };

  if (orderComplete) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Order Confirmed!
        </h2>
        <p className="text-gray-600 mb-4">
          Thank you for your purchase. Your order will be delivered soon.
        </p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-medium">
            Order Total: ₹{total.toFixed(2)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Checkout Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <User className="h-5 w-5 text-gray-500 mr-2" />
                <h3 className="text-lg font-semibold">Personal Information</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                  required
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      lastName: e.target.value,
                    }))
                  }
                  required
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                required
                className="w-full mt-4 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="whatsapp-updates"
                  checked={whatsappUpdates}
                  onChange={(e) => setWhatsappUpdates(e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="whatsapp-updates"
                  className="ml-2 flex items-center text-sm text-gray-700"
                >
                  <SiWhatsapp className="h-4 w-4 mr-1.5 text-green-600" />
                  Get order updates on WhatsApp
                </label>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <MapPin className="h-5 w-5 text-gray-500 mr-2" />
                <h3 className="text-lg font-semibold">Delivery Address</h3>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Street Address with Nearby Landmark"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, city: e.target.value }))
                    }
                    required
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        state: e.target.value,
                      }))
                    }
                    required
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        zipCode: e.target.value,
                      }))
                    }
                    required
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Smartphone className="h-5 w-5 text-gray-500 mr-2" />
                <h3 className="text-lg font-semibold">Payment Method</h3>
              </div>
              <div className="space-y-4">
                <div
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "upi"
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-blue-300"
                  }`}
                  onClick={() => setPaymentMethod("upi")}
                >
                  <input
                    type="radio"
                    id="upi"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={() => {}}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 mt-0.5"
                  />
                  <div className="ml-3 w-full">
                    <div className="flex items-center">
                      <Smartphone className="h-5 w-5 text-blue-600 mr-2" />
                      <label
                        htmlFor="upi"
                        className="text-gray-900 font-medium"
                      >
                        UPI Payment
                      </label>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Pay instantly via UPI apps or enter your UPI ID
                    </p>

                    {paymentMethod === "upi" && (
                      <div className="mt-4">
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Choose UPI App
                          </h4>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              {
                                name: "GPay",
                                scheme: "tez://upi/pay",
                                icon: "G",
                              },
                              {
                                name: "PhonePe",
                                scheme: "phonepe://upi/pay",
                                icon: "P",
                              },
                              {
                                name: "Paytm",
                                scheme: "paytmmp://upi/pay",
                                icon: "P",
                              },
                            ].map((app) => (
                              <button
                                key={app.name}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpiAppSelect(app.name, app.scheme);
                                }}
                                className={`flex items-center justify-center p-3 border rounded-md ${
                                  selectedUpiApp === app.name
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-gray-300 hover:bg-gray-50"
                                }`}
                              >
                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center mr-2 font-medium">
                                  {app.icon}
                                </div>
                                <span className="text-sm font-medium">
                                  {app.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="mt-2">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Or enter UPI ID
                          </h4>
                          <div className="flex rounded-md shadow-sm">
                            <input
                              type="text"
                              placeholder="yourname@upi"
                              value={upiId}
                              onChange={(e) => {
                                setUpiId(e.target.value);
                                setSelectedUpiApp(null);
                              }}
                              className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-l-md border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            />
                            <button
                              type="button"
                              className="inline-flex items-center px-3 py-2 border border-l-0 border-blue-500 rounded-r-md bg-blue-50 text-blue-600 hover:bg-blue-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Verify
                            </button>
                          </div>
                          {upiId && (
                            <p className="mt-1 text-xs text-gray-500">
                              Payment request will be sent to {upiId}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "cash"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-300 hover:border-green-300"
                  }`}
                  onClick={() => {
                    setPaymentMethod("cash");
                    setSelectedUpiApp(null);
                    setUpiId("");
                  }}
                >
                  <input
                    type="radio"
                    id="cash"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={() => {}}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 mt-0.5"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <IndianRupee className="h-5 w-5 text-green-600 mr-2" />
                      <label
                        htmlFor="cash"
                        className="text-gray-900 font-medium"
                      >
                        Cash on Delivery
                      </label>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Pay with cash when your order arrives
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={
                isProcessing ||
                (paymentMethod === "upi" && !selectedUpiApp && !upiId)
              }
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                `${
                  paymentMethod === "upi"
                    ? selectedUpiApp
                      ? `Pay with ${selectedUpiApp}`
                      : upiId
                      ? `Pay to ${upiId}`
                      : "Select Payment Method"
                    : "Place Order (COD)"
                } - ₹${total.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        <div>
          <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-sm"
                >
                  <span>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span>
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">₹{tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-lg font-bold text-blue-600">
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
