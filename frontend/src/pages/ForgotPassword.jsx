function ForgotPassword() {
  return (
    <div className="form-container">
      <h2>Forgot Password</h2>
      <input type="email" placeholder="Enter your registered email" />
      <button>Send Reset Link</button>
    </div>
  );
}

export default ForgotPassword;