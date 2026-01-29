import React from 'react';
import './IconList.scss';
import ThemeIcon from '../ThemeIcon/ThemeIcon';
import { Link } from 'react-router-dom';

const IconList = ({ icon, title, description, url }) => {
    return (
        <div className="col-lg-4 col-md-4 col-sm-6">
            <div className="icon-list text-center">
                <div className="icon-area">
                    <ThemeIcon icon={icon} />
                </div>
                <div className="icon-list-text">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <p><Link to={url}>Read More</Link></p>
                </div>
            </div>
        </div>
    );
};

export default IconList;
