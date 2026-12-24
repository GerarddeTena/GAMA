import { useContext, useState } from "react";
import '../../styles/views_Styles/Signup.scss';
import { Context, useAppContext } from "../../store/context/AppContext";
import { AuthContext } from "../../store/context/AuthContext";
import { FluxTypes } from "../../store/types/types";
import { User } from "../../store/types/api";

const Signup = () => {
    const { validToken } = useContext(AuthContext);

    const { actions } = useAppContext()
    const [user_name, setUser_Name] = useState('');
    const [user_password, setPassword] = useState('');
    const [user_email, setMail] = useState('');
    const [error, setError] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const submitUser = async (e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const userData: Pick<User, 'user_name' | 'user_password' | 'user_email'> = {
            user_name,
            user_password,
            user_email
        }
        try {
            const result = await actions.registerUserDispatcher(userData);
            console.log(result)
            console.log('Response:', result);

            if (result && result.user_id) {
                const userIdToNumber = localStorage.getItem('user_id')!;
                const userID = parseInt(userIdToNumber, 10);
                setError('REGISTRATION SUCCESFUL');
                validToken();
                const fetchedUser = await actions.getUserDispatcher(userID);
                if (fetchedUser !== undefined) {
                    setUser(fetchedUser);
                } else {
                    setError('Fetch ID incorrect');
                }
            } else {
                setError('Registration failed');
                console.error('Registration failed:', result);
            }
            window.location.href = '/user-profile';
        } catch (error) {
            console.error('Error:', error);
            setError('Registration failed');
        }
    }
    return (
        <>
            <section className="Form_SignUp">
                <h2 className="Form_Title">Sign Up</h2>
                <form className='Body_Form_SU'>
                    <div className="Label_Div">
                        <label>NAME: </label>
                        <input type="text" value={user_name} onChange={(e) => setUser_Name(e.target.value)} />
                    </div>
                    <div className="Label_Div">
                        <label>E-MAIL: </label>
                        <input type="email" value={user_email} onChange={(e) => setMail(e.target.value)} />
                    </div>
                    <div className="Label_Div">
                        <label>PASSWORD: </label>
                        <input type="password" value={user_password} onChange={(e) => setPassword(e.target.value)} />
                    </div>


                    <button type="submit" onClick={submitUser}>Sign Up!</button>
                </form>
                {error && <h1>{error}</h1>}
                {user && <h1>Welcome, {user.user_name}!</h1>}
            </section>
        </>
    )

}

export default Signup;