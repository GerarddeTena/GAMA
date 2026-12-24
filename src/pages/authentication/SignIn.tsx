import { FormEvent, useContext, useState } from "react";
import { useAppContext } from "../../store/context/AppContext";
import { AuthContext } from "../../store/context/AuthContext";
import { Loader } from "../../components/Loader";
import "../../styles/views_Styles/SignIn.scss";
import { LogInCredentials } from "../../store/types/api";

const SignIn = () => {
  const { validToken } = useContext(AuthContext);
  const { actions } = useAppContext();

  const [email, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkUser = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userData: LogInCredentials = {
      user_email: email,
      user_password: password,
    };

    try {
      setLoading(true);
      setError(null);

      const response = await actions.loginUserDispatcher(userData);
      if (!response) {
        setError("Login failed: Invalid email or password");
        return;
      }

      await actions.getUserDispatcher(response.user_id);
      validToken();
      window.location.href = "/about";
    } catch (err) {
      setError("An error occurred while logging in");
      console.error("Error logging in user:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="Form_SignIn">
      <h2 className="Form_Title">Sign In</h2>
      <form className="Body_Form_SI" onSubmit={checkUser}>
        <div className="Label_Div">
          <label htmlFor="signin-email">E-MAIL: </label>
          <input
            id="signin-email"
            type="email"
            value={email}
            onChange={(e) => setMail(e.target.value)}
            required
          />
        </div>

        <div className="Label_Div">
          <label htmlFor="signin-password">PASSWORD: </label>
          <input
            id="signin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="Submit_SI" type="submit">
          Sign In
        </button>
      </form>
      {error && <p>{error}</p>}
    </section>
  );
};

export default SignIn;