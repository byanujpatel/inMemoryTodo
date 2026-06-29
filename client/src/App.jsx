import { useState } from "react"

function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [todoTitle, setTodoTitle] = useState("")
  const [selectedUser, setSelectedUser] = useState(null)

  const [users, setUsers] = useState([
    { _id: "1", name: "Anuj", email: "anuj@example.com" },
    { _id: "2", name: "Rahul", email: "rahul@example.com" },
  ])

  const [todos, setTodos] = useState([
    { _id: "101", userId: "1", title: "Learn React basics", completed: false },
    { _id: "102", userId: "1", title: "Practice Tailwind", completed: true },
    { _id: "103", userId: "2", title: "Connect backend API", completed: false },
  ])

  const handleCreateUser = () => {
    if (!name.trim() || !email.trim()) {
      return
    }

    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
    }

    setUsers((prevUsers) => [newUser, ...prevUsers])
    setName("")
    setEmail("")
  }

  const handleCreateTodo = () => {
    if (!selectedUser || !todoTitle.trim()) {
      return
    }

    const newTodo = {
      _id: Date.now().toString(),
      userId: selectedUser._id,
      title: todoTitle,
      completed: false,
    }

    setTodos((prevTodos) => [newTodo, ...prevTodos])
    setTodoTitle("")
  }

  const selectedUserTodos = selectedUser
    ? todos.filter((todo) => todo.userId === selectedUser._id)
    : []

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Todo App Client
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Manage users and their todos from one clean dashboard.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Users</h2>
            <p className="mt-1 text-sm text-slate-500">
              Create a user and select one to manage todos.
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
              />
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
              />
              <button
                onClick={handleCreateUser}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800"
              >
                Create User
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {users.map((user) => (
                <button
                  key={user._id}
                  onClick={() => setSelectedUser(user)}
                  className={`block w-full rounded-xl border px-4 py-3 text-left ${
                    selectedUser?._id === user._id
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm opacity-80">{user.email}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Todos</h2>
            <p className="mt-1 text-sm text-slate-500">
              Create and manage todos for the selected user.
            </p>

            <div className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
              {selectedUser
                ? `Selected user: ${selectedUser.name}`
                : "No user selected"}
            </div>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Enter todo title"
                value={todoTitle}
                onChange={(e) => setTodoTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
              />
              <button
                onClick={handleCreateTodo}
                className="w-full rounded-xl bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
              >
                Add Todo
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {selectedUserTodos.length > 0 ? (
                selectedUserTodos.map((todo) => (
                  <div
                    key={todo._id}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3"
                  >
                    <p
                      className={`font-medium ${
                        todo.completed
                          ? "text-slate-400 line-through"
                          : "text-slate-800"
                      }`}
                    >
                      {todo.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Status: {todo.completed ? "Completed" : "Pending"}
                    </p>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                  {selectedUser
                    ? "No todos for this user yet."
                    : "Select a user to view todos."}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default App