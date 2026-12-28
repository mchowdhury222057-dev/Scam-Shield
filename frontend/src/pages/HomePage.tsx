import { useNavigate } from 'react-router-dom';

// Placeholder until login is connected. Replace with the logged-in user's name.
const userName = 'User';

export default function HomePage() {
  const navigate = useNavigate();

  function handleLogout() {
    // When login is connected, also clear the saved login here.
    navigate('/login');
  }

  return (
    <div className="text-teal-950">
      <header className="bg-teal-900 text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <p className="text-xl font-bold">ScamShield</p>
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-11 rounded-lg border border-teal-300 px-4 font-medium hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
        <h1 className="break-words text-3xl font-bold sm:text-5xl">Welcome, {userName}</h1>
        <p className="mt-3 text-lg text-teal-800">Got a message you're not sure about? Paste it below.</p>

        <form className="mt-8" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="message" className="font-semibold">
            Message to check
          </label>
          <textarea
            id="message"
            rows={7}
            placeholder="Paste an SMS, email or chat message"
            className="mt-2 block w-full resize-y rounded-3xl rounded-bl-none border-2 border-teal-800 bg-teal-50 p-5 text-base placeholder:text-teal-700 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-200 sm:text-lg"
          />

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled
              aria-describedby="check-note"
              className="min-h-12 rounded-lg bg-teal-800 px-6 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600"
            >
              Check message
            </button>
            <p id="check-note" className="text-sm text-slate-600">
              Checking messages is coming soon.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}
