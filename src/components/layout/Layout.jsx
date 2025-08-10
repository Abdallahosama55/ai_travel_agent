import Navbar from './Navbar';
import Navbar2 from './NavBar2';
import AdsHeader from './AdsHeader';
import AdsHeader2 from './AdsHeader2';
import Footer from './Footer';
import Footer2 from './Footer2';
export default function Layout({ children, hide = {} }) {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-[#e6f8f8]">
      {/* Ads Header */}
      {!hide.adsHeader && <AdsHeader2 />}
      
      {/* Navigation Bar */}
      {/* {!hide.navbar && <Navbar />} */}
      {!hide.navbar2 && <Navbar2 />}
      
      {/* Main content */}
      <main className="flex flex-col w-full  overflow-hidden">
        <div className="w-full flex flex-col justify-center items-center max-w-full sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1450px] mx-auto px-2 sm:px-3 md:px-4 ">
          {children}
        </div>
      </main>
      
      {/* Footer */}
      {/* {!hide.footer && <Footer />} */}
      {!hide.footer2 && <Footer2 />}
    </div>
  )
}