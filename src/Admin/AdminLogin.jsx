
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { adminLogin } from "../features/adminAuthSlice"
import "./css/AdminLogin.css"

function AdminLogin() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { loading, error } = useSelector((state) => state.adminAuth)

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            await dispatch(
                adminLogin({ email, password })
            ).unwrap()

            navigate("/admin/dashboard")

        } catch (error) {
            console.log(error)
        }
    }



    return (
        <div className="admin-login-page">
            <div className="admin-login-box">

                <div className="admin-login-icon">🔐</div>

                <h2>Admin Login</h2>
                <p>Login to your admin account</p>

                <form onSubmit={handleLogin}>

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="admin-login-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>
            </div>
        </div>
    )
}

export default AdminLogin
