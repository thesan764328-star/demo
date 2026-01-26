import React from 'react';

function Footer(props){
    return(
        <footer>
            <h1>{props.tagline}</h1>
            <h1>{props.copyright}</h1>
        </footer>
    );
}
export default Footer;