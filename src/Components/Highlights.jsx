import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";  
import Highlight from "./ui/Highlight";

const Highlights = () => {
  return (
    <section id="highlights">
        <div className="container">
            <div className="row">
                <h2 className="section__title">Why Choose <span className="purple">Library</span></h2>
                    <div className="highlight__wrapper">
                        <Highlight icon={<FontAwesomeIcon icon="bolt" />} title="Easy & Quick" description="Get access to a vast collection of books and resources at your fingertips." />
                        <Highlight icon={<FontAwesomeIcon icon="book-open" />} title="10,000+ Titles" description="Library has all your favorite books and resources." />
                        <Highlight icon={<FontAwesomeIcon icon="tags" />} title="Affordable Pricing" description="Enjoy competitive prices on a wide range of books and resources." />
                     </div>
                  
                     </div>
                
               
        </div>
    </section>
  );
}

export default Highlights;