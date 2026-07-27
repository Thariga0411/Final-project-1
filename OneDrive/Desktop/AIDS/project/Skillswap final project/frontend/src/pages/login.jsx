import "./Login.css";

function Login() {
  return (
    <div className="container">
      <div className="login-box">

        <h1>login</h1>

        <label>Email :</label>
        <input type="email" />

        <label>Password :</label>
        <input type="password" />

        <button className="login-btn">
          log in
        </button>

        <p>or</p>

        <button className="google-btn">
          sign in with google

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
            alt="Google"
          />
        </button>

      </div>
    </div>
  );
}

export default Login;