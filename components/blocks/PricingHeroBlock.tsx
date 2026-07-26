import en from "@/locales/en"
import sv from "@/locales/sv"
import { useRouter } from "next/router"
import Image from "next/image"
import ScrollReveal from "@/components/transition/ScrollReveal"
import Script from "next/script"
import React from "react"

export default function PricingHeroBlock() {
  const router = useRouter()
  const { locale } = router
  const t = locale === "en" ? en : sv

  return (
    <section className="relative hero-height pt-8 flex flex-col justify-between items-center gap-10 mb-10">
      <div className="w-full text-center mb-6 lg:mb-0 flex flex-col items-center">
        <div
          className="flex flex-col items-center w-full justify-center"
          style={{
            backgroundImage: `url('/images/pricing/store-hero-bg.svg')`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "auto",
            backgroundPosition: "center bottom",
          }}
        >
          <ScrollReveal className="flex justify-center">
            <Image
              src="/prebuilt-store-icon.png"
              className="w-[38px] h-[38px] md:w-[70px] md:h-[70px] "
              width={70}
              height={70}
              alt="store-icon"
            />
          </ScrollReveal>
          <div className="max-w-5xl flex items-center justify-center text-center px-5 mb-6 mt-2">
            <h1 className="text-[22px] md:text-[48px] md:leading-[55px] font-bold font-jakarta">
              {t.pricingData.hero.title}
            </h1>
          </div>
          <div className="text-[#434C69] font-poppins max-w-[742px] text-[12px] md:text-base text-center px-2 mb-6">
            {t.pricingData.hero.desc}
          </div>

          <div className="flex flex-col justify-center bg-[#EDF5FED9] rounded-[15px] p-[17px] w-full max-w-[739px] h-auto max-h-[450px] relative overflow-hidden">
            {/* Play Video Overlay */}
            <div
              className="absolute bg-[#225AEA] text-white flex items-center justify-center z-10 px-4"
              style={{
                width: "calc(100% - 32px)",
                height: "23px",
                top: "14px",
                left: "16px",
                borderRadius: "2px 0px 0px 0px",
              }}
            >
              <Image
                src="/icons/home/video-play-sm.svg"
                alt="play video"
                width={16}
                height={16}
              />
              <h3 className="text-[8px] md:text-[10px] lg:text-sm ml-2">
                {t.homeData.heroVideoDesc}
              </h3>
            </div>
            {/* Hero Video */}
            <div className="relative w-full h-[187px] md:h-[423px] pt-4">
              <div
                id="vidalytics_embed_oLqN1ccysOMQjI2r"
                style={{
                  width: "100%",
                  position: "relative",
                  paddingTop: "56.25%",
                }}
              ></div>
              <Script
                id="vidalytics-embed-script-pricing-hero"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                  __html: `
(function (v, i, d, a, l, y, t, c, s) {
  y='_'+d.toLowerCase();c=d+'L';if(!v[d]){v[d]={};}if(!v[c]){v[c]={};}if(!v[y]){v[y]={};}var vl='Loader',vli=v[y][vl],vsl=v[c][vl + 'Script'],vlf=v[c][vl + 'Loaded'],ve='Embed';
  if (!vsl){vsl=function(u,cb){
    if(t){cb();return;}s=i.createElement("script");s.type="text/javascript";s.async=1;s.src=u;
    if(s.readyState){s.onreadystatechange=function(){if(s.readyState==="loaded"||s.readyState=="complete"){s.onreadystatechange=null;vlf=1;cb();}};}else{s.onload=function(){vlf=1;cb();};}
    i.getElementsByTagName("head")[0].appendChild(s);
  };}
  vsl(l+'loader.min.js',function(){if(!vli){var vlc=v[c][vl];vli=new vlc();}vli.loadScript(l+'player.min.js',function(){var vec=v[d][ve];t=new vec();t.run(a);});});
})(window, document, 'Vidalytics', 'vidalytics_embed_oLqN1ccysOMQjI2r', 'https://fast.vidalytics.com/embeds/P54EXqAT/oLqN1ccysOMQjI2r/');
                `,
                }}
              />
            </div>
          </div>
        </div>
        <div className="icons-container_ann hidden md:block lg:block w-full mt-2">
          <div className="icon-section_ann font-inter">
            <span className="font-inter">
              <img src="/img/calender.svg" alt="svg" />
              Beprövade e-butiker
            </span>
            <span className="font-inter">
              <img src="/img/hand.svg" alt="svg" />
              Snabb leverans
            </span>
            <span className="font-inter">
              <img src="/img/check.svg" alt="svg" />
              Verifierade partners
            </span>
          </div>
        </div>
        {/* Button */}
        <div className="mt-2 mb-5 lg:mt-2 flex w-full items-center justify-center">
          <div className="w-full max-w-[739px] mt-2 mb-5 lg:mt-2 flex items-center justify-center">
            <button
              onClick={() =>
                window.open("https://buy.stripe.com/aFa7sKfnNcGJ9sAdQaf7i00")
              }
              className="text-[#fff] bg-[#225AEA] font-jakarta w-full h-[67.32px] rounded-[7px] shadow-inner button-shadow"
              style={{
                boxShadow: `
            inset 11px 1px 19.4px 0px rgba(255, 255, 255, 0.3), 
            inset -4px 0px 5.8px 0px rgba(255, 255, 255, 0.25)`,
              }}
            >
              <p className="font-[600] text-[18px]">Få din butik 999 SEK!</p>
              <p className="font-[500] text-[12px] text-[#D4CFCF]">
                & Lås upp 6 gratis gåvor
              </p>
            </button>
          </div>
        </div>
        {/* Horizontal line */}
        <Image
          src="/horizontal-line.png"
          className="w-[726px] hidden md:block mb-2"
          width={100}
          height={100}
          alt="hr"
        />
        {/* Payment options */}
        <Image
          src="/e-payments.svg"
          className="w-[577px] hidden md:block"
          width={577}
          height={31}
          alt="payment-options"
        />
      </div>
    </section>
  )
}
