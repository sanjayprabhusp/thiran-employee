import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex text-sm text-gray-500 dark:text-gray-400 mb-6" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <FaHome className="mr-2 w-4 h-4" />
            Home
          </Link>
        </li>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = value.replace(/-/g, ' ');

          return (
            <li key={to} className="flex items-center">
              <FaChevronRight className="mx-1 text-gray-300 dark:text-gray-650 w-3 h-3" />
              {isLast ? (
                <span className="capitalize text-gray-800 dark:text-gray-200 font-semibold truncate max-w-[120px] sm:max-w-none">
                  {label}
                </span>
              ) : (
                <Link
                  to={to}
                  className="capitalize hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
