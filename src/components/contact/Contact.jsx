import { useEffect } from "react";
import AdsHeader2 from "../layout/AdsHeader2";
import Footer2 from "../layout/Footer2";
import Navbar2 from "../layout/NavBar2";

export default function Contact({hide}) {
      useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup on unmount
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return (
    <div className=" w-full">
    
      
      {/* Main content */}
    
    <div
      className="calendly-inline-widget"
      data-url="https://calendly.com/wasila-vbooking/ai-travel-agent-demo"
      style={{ minWidth: '100%', height: '700px' }}
    ></div>
        </div>

  
  )
}