
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {fetchUsers,updateUserStatus} from "../features/userSlice"
import "./css/UsersManage.css"

function UserManage() {
    const dispatch = useDispatch()

    const users = useSelector((state) => state.users.items)
    const loading = useSelector((state) => state.users.loading)
    const error = useSelector((state) => state.users.error)

    const [search, setSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

    const usersPerPage = 5

    useEffect(() => {
        dispatch(fetchUsers())
    }, [dispatch])

    // Active / Blocked toggle
    const handleStatusChange = (user) => {
        const newStatus =
            user.status === "Blocked" ? "Active" : "Blocked"

        dispatch(updateUserStatus({
            id: user.id,
            status: newStatus
        }))
    }

    // Search by name only
    const filteredUsers = users.filter((user) => {
        const name =
            user.name || user.fullName || user.username || ""

        return name.toLowerCase().includes(search.toLowerCase())
    })

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

    const startIndex = (currentPage - 1) * usersPerPage

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + usersPerPage
    )

    // Summary
    const blockedUsers = users.filter(
        (user) => user.status === "Blocked"
    ).length

    const handleSearch = (value) => {
        setSearch(value)
        setCurrentPage(1)
    }

    return (
        <div className="users-manage">

            <div className="users-header">
                <div>
                    <h1>Users Management</h1>
                    <p>Manage and monitor all registered users</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="users-summary">

                <div className="user-card total-card">
                    <div className="user-card-icon">👥</div>
                    <div>
                        <p>Total Users</p>
                        <h2>{loading ? "..." : users.length}</h2>
                    </div>
                </div>

                <div className="user-card blocked-card">
                    <div className="user-card-icon">🚫</div>
                    <div>
                        <p>Blocked Users</p>
                        <h2>{loading ? "..." : blockedUsers}</h2>
                    </div>
                </div>

            </div>

            {/* Users Table */}
            <div className="users-table-container">

                <div className="users-table-header">
                    <div>
                        <h2>All Users</h2>
                        <p>View and manage registered users</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="user-search"
                    />
                </div>

                {loading && (
                    <p className="users-message">Loading users...</p>
                )}

                {error && (
                    <p className="users-error">{error}</p>
                )}

                {!loading && !error && (
                    <>
                        <div className="users-table-scroll">
                            <table className="users-table">

                                <thead>
                                    <tr>
                                        <th>User ID</th>
                                        <th>User</th>
                                        <th>Email</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {currentUsers.map((user) => {
                                        const name =
                                            user.name ||
                                            user.fullName ||
                                            user.username ||
                                            "N/A"

                                        const status = user.status || "Active"

                                        return (
                                            <tr key={user.id}>
                                                <td className="user-id">
                                                    #{user.id}
                                                </td>

                                                <td>
                                                    <div className="user-name-cell">
                                                        <div className="user-avatar">
                                                            {name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <span>{name}</span>
                                                    </div>
                                                </td>

                                                <td>{user.email || "N/A"}</td>

                                                <td>
                                                    <button
                                                        className={`user-status-btn ${
                                                            status === "Blocked"
                                                                ? "blocked"
                                                                : "active"
                                                        }`}
                                                        onClick={() =>
                                                            handleStatusChange(user)
                                                        }
                                                    >
                                                        <span className="status-dot"></span>
                                                        {status}
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })}

                                    {filteredUsers.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="no-users">
                                                No users found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>
                        </div>

                        {/* Pagination */}
                        {filteredUsers.length > 0 && (
                            <div className="users-pagination">
                                <p>
                                    Showing {startIndex + 1} to{" "}
                                    {Math.min(startIndex + usersPerPage, filteredUsers.length)}{" "}
                                    of {filteredUsers.length} users
                                </p>

                                <div className="pagination-buttons">
                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() =>
                                            setCurrentPage((prev) => prev - 1)
                                        }
                                    >
                                        Previous
                                    </button>

                                    <span>
                                        {currentPage} / {totalPages}
                                    </span>

                                    <button
                                        disabled={currentPage === totalPages}
                                        onClick={() =>
                                            setCurrentPage((prev) => prev + 1)
                                        }
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}

            </div>
        </div>
    )
}

export default UserManage
