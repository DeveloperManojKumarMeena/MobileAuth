import { useEffect, useState } from "react";
import { getAuth, signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import app from "../service/firebase";

function MobilenoAuth() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const auth = getAuth(app);

  // 🔹 reCAPTCHA sirf ek baar create hoga
  useEffect(() => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha",
      {
        size: "normal",
      }
    );
  }, [auth]);

  // 🔹 OTP send function
  const sendOtp = async () => {
    try {
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmation(confirmationResult);
      alert("OTP sent successfully");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // 🔹 OTP verify function
  const verifyOtp = async () => {
    try {
      await confirmation.confirm(otp);
      alert("Login successful");
    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div>
      <h2>Phone Login</h2>

      <input
        type="text"
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={sendOtp}>Send OTP</button>

      <br /><br />

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button onClick={verifyOtp}>Verify OTP</button>

      <div id="recaptcha"></div>
    </div>
  );
}

export default MobilenoAuth;
