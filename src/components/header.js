import React from 'react';
import { Navigation } from '../router/navigation';
export function Header() {
  return (
    <div className="container">
      <header className="blog-header py-3">
        <div className="row flex-nowrap justify-content-between align-items-center">
          <div className="col-4 pt-1"></div>
          <div className="col-4 text-center"></div>
          <div className="col-4 d-flex justify-content-end align-items-center">
            <a className="link-secondary" href="#" aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="mx-3"
                role="img"
                viewBox="0 0 24 24"
              >
              </svg>
            </a>
          </div>
        </div>
      </header>
 <Navigation/>
              <div className="p-4 p-md-5 mb-4 text-white rounded bg-dark">
          <div className="col-md-6 px-0">
            <h1 className="display-4 fst-italic">Aleksandar Music Label Group</h1>
            <p className="lead my-3">
              Welcome to the website of the biggest music label group in Scandinavia.
              The one and only Aleksandar Music Label Group.
            </p>
          </div>
        </div>
       
    </div>
  );
}
