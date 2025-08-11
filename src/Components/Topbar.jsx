import React from 'react';

const Topbar = (props) => {
    return (
        <header className='bg-white fixed top-0 left-0 w-full h-12 shadow-gray  z-50 shadow-md '>
            <h1 className='font-serif float-left ml-2 mt-2 mr-4 text-2xl'>HIKER</h1>
            <div className='rounded-full h-11 w-12 float-right mt-1 mr-6'>
                <img className='h-10 w-12' src='https://www.hariomweb.org/wp-content/uploads/2017/07/webdesign-logo.png'>
                </img>
            </div>
        </header>
    );
};

export default Topbar;