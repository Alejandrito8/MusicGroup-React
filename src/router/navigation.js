import React from 'react';
import { Link } from 'react-router-dom';

export function Navigation() {
  return (
      <ul className="nav nav-pills justify-content-between">
        <li className="nav-item">
          <Link to="../" className="nav-link">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link to="../music-groups" className="nav-link">
            Music Groups
          </Link>
        </li>
        <li className="nav-item">
          <a
            href="https://www.ticketmaster.com/discover/concerts"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Concert Tickets
          </a>
        </li>
        <li className="nav-item">
          <Link to="../about-us" className="nav-link">
            About us
          </Link>
        </li>
      </ul>
  );
}
