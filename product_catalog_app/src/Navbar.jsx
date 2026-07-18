

import React from 'react';
import { Link } from 'react-router-dom';

function Navbar(){
  return (
    <nav>
      <Link to="/products">product catalog</Link>
    </nav>
  );
}

export default Navbar;
