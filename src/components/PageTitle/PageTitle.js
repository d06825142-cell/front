import React from 'react';
import './PageTitle.scss';

const PageTitle = ({title,description}) => {
    return (
        <div className='page-title'>
            <div className="container">
                <h2>News & Articles</h2>
                <p>Stay Updated with Bidnest’s Latest Trends and Tips
                </p>
            </div>
        </div> 
    );
};

export default PageTitle;