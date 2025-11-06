import axios from 'axios';

import { Link, Outlet } from 'react-router-dom';
import "./parent.css"

function NavSectioon() {

    return (
        <div className='parent-nav'>
            <div className="left-sidebar">
                <div>
                    <Link to="/product-card">
                        <div>
                            for card
                        </div>
                    </Link>
                    <Link to="/product-rows">
                        <div>
                            for rows
                        </div>
                    </Link>
                </div>
            </div>
            <div>
                <Outlet />
            </div>
        </div>
    )
}

export default NavSectioon