import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { ProductContext } from "../context/ProductContext";
import useCalculateLogics from "../../Utils/CalculateLogics";
import OrderSummary2 from "../reusableComponents/OrderSummary2";
const CheckOut = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [mobileAccount, setMobileAccount] = useState("");
  const [mobileAccount1, setMobileAccount1] = useState("");
  const [card, setCard] = useState("");

  const [activeTab, setActiveTab] = useState("bank");

  //cart Context
  const { cart } = useContext(ProductContext);

  // calculate logics
  const { quantities, subTotal, shippingFee, taxFee, total } = useCalculateLogics(cart)

  const handleForm = (e) => {
    e.preventDefault();

    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setCity("");
    setExpiry("");
    setCvc("");
    setBankAccount("");
    setMobileAccount("");
    setMobileAccount1("");
    setCard("");

    toast.success("Payment Successfull..");
  };

  return (
    <div className="ordersummery-container dark:bg-[#29313f] bg-[#f6f6f7]">
      <div className="container">
        <div className="checkout flex flex-col md:flex-row  lg:gap-6 mt-16 lg:mt-28 mx-4">

          {/** LEFT SECTION — SCROLLS NORMALLY */}
          <div className="checkout-info w-full md:w-1/2">
            <h2 data-aos="fade-up" className=" dark:text-white text-3xl mt-10 font-bold">Checkout</h2>

            <form onSubmit={handleForm}>
              {/* CONTACT SECTION */}
              <div data-aos="fade-up" className="w-full dark:bg-[#374151] bg-white rounded-md py-7 px-6 my-10">
                <h4 className="font-bold text-lg">Contact Information</h4>

                <fieldset className="fieldset my-5">
                  <legend className="fieldset-legend dark:text-white">Full Name</legend>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="input w-full dark:bg-[#303846] dark:text-gray-300"
                  />
                </fieldset>

                <fieldset className="fieldset my-5">
                  <legend className="fieldset-legend dark:text-white">Email</legend>
                  <input
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="input w-full  dark:bg-[#303846] dark:text-gray-300"
                  />
                </fieldset>

                <fieldset className="fieldset my-5">
                  <legend className="fieldset-legend dark:text-white">Phone Number</legend>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="number"
                    className="input w-full  dark:bg-[#303846] dark:text-gray-300"
                    placeholder="03XXX-XXXXXXX"
                  />
                </fieldset>

                <fieldset className="fieldset my-5">
                  <legend className="fieldset-legend dark:text-white">Shipping Address</legend>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    type="text"
                    className="input w-full  dark:bg-[#303846] dark:text-gray-300"
                  />
                </fieldset>

                <fieldset className="fieldset mt-5">
                  <legend className="fieldset-legend dark:text-white">City</legend>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    type="text"
                    className="input w-full  dark:bg-[#303846] dark:text-gray-300"
                  />
                </fieldset>
              </div>

              {/* PAYMENT SECTION */}
              <div data-aos="fade-up" className="w-full dark:bg-[#374151] bg-white rounded-md py-3 px-6 my-10">
                <h4 className="font-bold text-lg py-3">Payment Method</h4>

                <div className="tabs tabs-box ">

                  {/* CREDIT CARD */}
                  <input
                    type="radio"
                    name="payment_tab"
                    className="tab border  w-[50%] font-semibold py-7"
                    aria-label="Credit Card"
                    onChange={() => setActiveTab("card")}
                  />
                  <div className="tab-content bg-base-100 border-base-300 p-6">

                    <fieldset className="fieldset">
                      <legend className="fieldset-legend">Card Number</legend>
                      <input
                        value={card}
                        onChange={(e) => setCard(e.target.value)}
                        type="number"
                        required={activeTab === "card"}
                        className="input w-full"
                        placeholder="1234 5678 9123 4567"
                      />
                    </fieldset>

                    <div className="flex gap-3 my-3">
                      <fieldset className="fieldset w-full">
                        <legend className="fieldset-legend">Expiry Date</legend>
                        <input
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          type="date"
                          required={activeTab === "card"}
                          className="input w-full"
                        />
                      </fieldset>

                      <fieldset className="fieldset w-full">
                        <legend className="fieldset-legend">CVC</legend>
                        <input
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          type="text"
                          required={activeTab === "card"}
                          className="input w-full"
                          placeholder="123"
                        />
                      </fieldset>
                    </div>
                  </div>

                  {/* BANK TRANSFER */}
                  <input
                    type="radio"
                    name="payment_tab"
                    className="tab border w-[49%] font-semibold py-7"
                    aria-label="Bank Transfer"
                    defaultChecked
                    onChange={() => setActiveTab("bank")}
                  />
                  <div className="tab-content bg-base-100 border-base-300 p-6">

                    <div className="bg-[#f9fafa] dark:bg-[#414652] p-6 rounded-md">
                      <h4 className="font-semibold py-3">Bank Account Details:</h4>
                      <p className="py-2">Bank: HBL</p>
                      <p className="py-2">Account Title: Reid Fashion Store</p>
                      <p className="py-2">Account Number: 1234-5678901-03</p>
                      <p className="py-2">IBAN: PK36HABB0000123456789013</p>
                    </div>

                    <fieldset className="fieldset my-5">
                      <legend className="fieldset-legend ">
                        Your Bank Account Number
                      </legend>
                      <input
                        value={bankAccount}
                        onChange={(e) => setBankAccount(e.target.value)}
                        type="text"
                        required={activeTab === "bank"}
                        className="input w-full dark:bg-[#414652] dark:text-gray-300"
                      />
                    </fieldset>
                  </div>

                  {/* EASYPAISA */}
                  <input
                    type="radio"
                    name="payment_tab"
                    className="tab border w-[50%] font-semibold py-7 my-3"
                    aria-label="Easypaisa"
                    onChange={() => setActiveTab("easypaisa")}
                  />

                  <div className="tab-content bg-base-100  border-base-300 p-6">
                    <div className="bg-[#f6f6f7] rounded-md p-5 dark:bg-[#414652]">
                      <h5 className="font-semibold py-3">Easypaisa Account Details:</h5>
                      <p className="py-2">Account Title: Modiva Fashion Store</p>
                      <p className="py-2">Mobile Number: 0342-1234567</p>
                    </div>

                    <fieldset className="fieldset my-5">
                      <legend className="fieldset-legend">Your Mobile Account Number</legend>
                      <input
                        value={mobileAccount}
                        onChange={(e) => setMobileAccount(e.target.value)}
                        type="text"
                        required={activeTab === "easypaisa"}
                        className="input w-full dark:bg-[#414652]"
                        placeholder="03XXX-XXXXXXX"
                      />
                    </fieldset>
                  </div>

                  {/* JAZZCASH */}
                  <input
                    type="radio"
                    name="payment_tab"
                    className="tab border w-[49%] font-semibold py-7 my-3"
                    aria-label="JazzCash"
                    onChange={() => setActiveTab("jazzcash")}
                  />

                  <div className="tab-content bg-base-100 border-base-300 p-6">
                    <div className="bg-[#f9fafa] p-6 rounded-md dark:bg-[#414652]">
                      <h4 className="font-semibold py-3">JazzCash Account Details:</h4>
                      <p className="py-2">Account Title: Modiva Fashion Store</p>
                      <p className="py-2">Mobile Number: 0300-1234567</p>
                    </div>

                    <fieldset className="fieldset my-5">
                      <legend className="fieldset-legend">Your Mobile Account Number</legend>
                      <input
                        value={mobileAccount1}
                        onChange={(e) => setMobileAccount1(e.target.value)}
                        type="text"
                        required={activeTab === "jazzcash"}
                        className="input w-full dark:bg-[#414652]"
                        placeholder="03XX-XXXXXXXXX"
                      />
                    </fieldset>
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="bg-black text-white w-full rounded-sm py-4 my-4"
                >
                  Complete Order
                </button>
              </div>
            </form>
          </div>

          {/** RIGHT SECTION — STICKY */}
          <div data-aos="fade-up" className="w-full md:w-1/2">
            <div className="sticky top-24 mt-[117px]  dark:bg-[#374151] dark:text-gray-300 bg-white rounded-md py-7 px-6 my-10 shadow-sm">

              {cart.map((item) => (
                <OrderSummary2
                  key={item.id}
                  item={item}
                  quantity={quantities[item.id]}
                  subTotal={subTotal}
                  shippingFee={shippingFee}
                  taxFee={taxFee}
                  total={total}
                 
                />
              ))}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckOut;
