import  React from 'react';
import "./Gallery.css";
import img1 from '../assets/b1.png';
import img2 from '../assets/b2.png';
import img3 from '../assets/b3.png';
import img4 from '../assets/b4.png';
import img5 from '../assets/b5.png';
import img6 from '../assets/d1.png';
import img7 from '../assets/n1.png';
import img8 from '../assets/n2.png';

const images = [img1,img2,img3,img4,img5,img6,img7,img8];

function Gallery(){
    return(
        <div className="Gallery">
            {images.map((img, index) =>
            (
                <img key={index} src={img} alt={`Gallery-${index}`}
                />
    ))}
    </div>
    );
}
export default Gallery;

