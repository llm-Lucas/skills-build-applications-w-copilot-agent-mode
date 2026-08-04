import './App.css'

function App() {
  return (
    <main className="container py-5">
      <section className="row align-items-center g-4">
        <div className="col-lg-7">
          <p className="text-uppercase fw-semibold text-primary">OctoFit Tracker</p>
          <h1 className="display-4 fw-bold mb-3">Modern fitness tracking for ambitious teams.</h1>
          <p className="lead text-muted mb-4">
            Log workouts, monitor progress, and keep every teammate motivated from one polished experience.
          </p>
          <div className="d-flex gap-3">
            <a className="btn btn-primary btn-lg" href="#features">Explore features</a>
            <a className="btn btn-outline-secondary btn-lg" href="http://localhost:8000/api/health">Check API</a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 p-4">
            <h2 className="h4 fw-bold mb-3">What&apos;s included</h2>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">• Activity logging and milestones</li>
              <li className="mb-2">• Team-based leaderboards</li>
              <li>• Personalized workout suggestions</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="features" className="row g-4 mt-4">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h3 className="h5 fw-semibold">Track workouts</h3>
              <p className="text-muted mb-0">Record progress in seconds and revisit trends over time.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h3 className="h5 fw-semibold">Lead the team</h3>
              <p className="text-muted mb-0">Celebrate milestones with a live leaderboard experience.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h3 className="h5 fw-semibold">Stay motivated</h3>
              <p className="text-muted mb-0">Receive tailored suggestions that adapt to each routine.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
