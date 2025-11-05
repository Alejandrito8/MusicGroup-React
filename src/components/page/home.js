import React from 'react';
import { Link } from 'react-router-dom';

export function HomePage () {
  return (
    <div>
      <main className="container">
        <div className="row mb-2">
          <div className="col-md-6">
            <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
              <div className="col p-4 d-flex flex-column position-static">
                <h3 className="mb-0">Music Groups</h3>
                <div className="mb-1 text-muted">May 12 2025</div>
                <p className="card-text mb-auto">
                  Here you can see the list of all our amazing music groups.
                  A combination of stars, and upcoming superstars!
                </p>
                <Link to="/music-groups" className="stretched-link">List of music groups</Link>
              </div>
              <div className="col-auto d-none d-lg-block">
                <img src="/img/music-groups.jpg" width="200" height="250" alt="Music Groups" />
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
              <div className="col p-4 d-flex flex-column position-static">
                <h3 className="mb-0">About us</h3>
                <div className="mb-1 text-muted">August 16 2004</div>
                <p className="mb-auto">
                  Want to learn more about us and what we want to accomplish?
                  Or maybe just want to take part in our history?
                </p>
                <Link to="/about-us" className="stretched-link">Read About us</Link>
              </div>
              <div className="col-auto d-none d-lg-block">
                <img src="/img/About-us.jpg" width="200" height="250" alt="About Us" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
