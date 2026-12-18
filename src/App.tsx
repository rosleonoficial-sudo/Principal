import React, { Suspense, lazy } from "react";
import LiveViewerCounter from "./components/LiveViewerCounter";
import AboutMe from "./components/AboutMe";
import ReturnPolicySecurity from "./components/ReturnPolicySecurity";
import FloatingHelpButton from "./components/FloatingHelpButton";
import { GroupSelectionSection } from "./components/GroupSelectionSection";
import PastOffersCarousel from "./components/PastOffersCarousel";

const GroupNotification = lazy(() => import("./components/GroupNotification"));

export default function App() {

  const PIXEL_02_ID = "954536017305711";

  const trackSingleLead = () => {
    if (typeof window !== "undefined" && (window as any).fbq) {
      try {
        (window as any).fbq("trackSingle", PIXEL_02_ID, "Lead");
      } catch (err) {
        console.error("Error sending pixel event:", err);
      }
    }
  };

  const openGroupWithLead = (url: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackSingleLead();
    setTimeout(() => {
      window.open(url, "_blank");
    }, 150);
  };

  const handleOpenOfertasGerais = (e?: React.MouseEvent) =>
    openGroupWithLead("https://chat.whatsapp.com/G4lV12RapgX4fVlfTdajs4?s=cl&p=a&iam=2", e);

  const handleOpenEletronicos = (e?: React.MouseEvent) =>
    openGroupWithLead("https://chat.whatsapp.com/BpyBcv6Rnk37onN4NWmslV?s=cl&p=a&iam=2", e);

  const handleOpenFitness = (e?: React.MouseEvent) =>
    openGroupWithLead("https://chat.whatsapp.com/L4PZK11TC3E3sGuCiUPCEp", e);

  const handleOpenAutomotivo = (e?: React.MouseEvent) =>
    openGroupWithLead("https://chat.whatsapp.com/JR2u2DVpN0a70YxHIgpaX7?s=cl&p=a&mlu=4&ilr=4&iam=2", e);

  const handleOpenCanalWhatsApp = () => {
    trackSingleLead();
  };

  const handleOpenCanalTelegram = () => {
    trackSingleLead();
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col text-zinc-950 overflow-x-clip selection:bg-orange-100 selection:text-orange-600">
      
      {/* 1. Top Urgent Bar */}
      <div className="w-full bg-[#FF6A00] text-white py-3.5 px-4 text-center text-xs sm:text-sm font-extrabold tracking-wide uppercase shadow-md select-none">
        ATENÇÃO: APROVEITE ENQUANTO ESTA PÁGINA APARECE PRA VOCÊ!
      </div>

      {/* 2. Main Promotions Presentation Area */}
      <header className="w-full max-w-6xl mx-auto px-4 mt-4 sm:mt-6 text-center flex flex-col items-center">
        {/* Small Gray Eyebrow */}
        <p className="text-xs sm:text-sm md:text-base text-zinc-500 font-semibold tracking-normal mb-2 max-w-xl leading-snug">
          A Black Friday acabou. Reforma tributária e novas taxas no radar.
        </p>

        {/* Single Combined Bold Headline */}
        <h1 className="font-display font-black text-lg min-[360px]:text-[19px] min-[390px]:text-xl sm:text-2xl md:text-[26px] lg:text-[31px] xl:text-[35px] tracking-tight uppercase leading-[1.18] mb-2.5">
          <span className="text-[#FF6A00] block sm:inline">OS PREÇOS PODEM SUBIR.</span>{" "}
          <span className="text-zinc-950">MAS EU TE AJUDO A </span>
          <span className="text-[#00C853] whitespace-nowrap">PAGAR MAIS BARATO.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-[15px] sm:text-base md:text-lg text-zinc-700 font-medium tracking-normal mt-0.5 mb-1 text-center max-w-xl leading-relaxed">
          Eu garimpo as ofertas e mando o{" "}
          <strong className="font-extrabold underline underline-offset-2 text-zinc-900">
            link e o cupom
          </strong>{" "}
          direto no seu WhatsApp.
        </p>
      </header>

      {/* 3. Action Buttons & Trust elements */}
      <main className="flex-grow w-full">
        <div id="action-buttons" className="w-full max-w-lg mx-auto px-4 flex flex-col items-center gap-[14px] mt-4 mb-2.5 text-center">
          
          {/* 1. Ofertas Gerais Group CTA Button */}
          <button
            id="btn-ofertas-gerais"
            onClick={handleOpenOfertasGerais}
            className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#1DB355] via-[#16A34A] to-[#13873E] border border-white/15 shadow-[0_4px_12px_rgba(22,163,74,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(22,163,74,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
          >
            {/* Subtle top highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
            
            {/* Subtle moving shine sweep */}
            <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
            
            {/* Official WhatsApp Logo */}
            <svg 
              className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
            </svg>
            
            <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.3)] z-10">Grupo Ofertas Gerais</span>
          </button>

          {/* 2. Main Eletrônicos CTA */}
          <button
            id="btn-eletronicos"
            onClick={handleOpenEletronicos}
            className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#8A4FF2] via-[#7C3AED] to-[#682BD6] border border-white/15 shadow-[0_4px_12px_rgba(124,58,237,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(124,58,237,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
          >
            {/* Subtle top highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
            
            {/* Subtle moving shine sweep */}
            <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
            
            {/* Official WhatsApp Logo */}
            <svg 
              className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
            </svg>
            
            <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] z-10">Grupo Eletrônicos</span>
          </button>

          {/* 3. Grupo Fitness CTA */}
          <button
            id="btn-fitness"
            onClick={handleOpenFitness}
            className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#F4681C] via-[#EA580C] to-[#CC4B08] border border-white/15 shadow-[0_4px_12px_rgba(234,88,12,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(234,88,12,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
          >
            {/* Subtle top highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
            
            {/* Subtle moving shine sweep */}
            <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
            
            {/* Official WhatsApp Logo */}
            <svg 
              className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
            </svg>
            
            <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.3)] z-10">Grupo Fitness</span>
          </button>

          {/* 4. Grupo Automotivo CTA */}
          <button
            id="btn-automotivo"
            onClick={handleOpenAutomotivo}
            className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#E63737] via-[#DC2626] to-[#BC1E1E] border border-white/15 shadow-[0_4px_12px_rgba(220,38,38,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(220,38,38,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
          >
            {/* Subtle top highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
            
            {/* Subtle moving shine sweep */}
            <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
            
            {/* Official WhatsApp Logo */}
            <svg 
              className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
            </svg>
            
            <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] z-10">Grupo Automotivo</span>
          </button>

          <div id="channel-buttons" className="w-full flex flex-col items-center gap-[14px]">
            {/* 5. Canal do WhatsApp CTA Button */}
            <a
              id="btn-canal-whatsapp"
              href="https://whatsapp.com/channel/0029VbE8o5T23n3YhIykt61W"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenCanalWhatsApp}
              className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#179E8E] via-[#128C7E] to-[#0E7468] border border-white/15 shadow-[0_4px_12px_rgba(18,140,126,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(18,140,126,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
            >
              {/* Subtle top highlight */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
              
              {/* Subtle moving shine sweep */}
              <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
              
              {/* Official WhatsApp Logo */}
              <svg 
                className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
                viewBox="0 0 24 24"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
              </svg>
              
              <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.28)] z-10">Canal do WhatsApp</span>
            </a>

            {/* 6. Canal do Telegram CTA Button */}
            <a
              id="btn-canal-telegram"
              href="https://t.me/ofertasrosleon"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenCanalTelegram}
              className="group w-full max-w-md h-[54px] sm:h-[60px] px-4 min-[360px]:px-6 sm:px-8 rounded-full bg-gradient-to-b from-[#2CA9E6] via-[#229ED9] to-[#1A84B8] border border-white/15 shadow-[0_4px_12px_rgba(34,158,217,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:shadow-[0_6px_16px_rgba(34,158,217,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-[1.04] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] text-white font-extrabold leading-none transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer outline-none relative overflow-hidden whitespace-nowrap text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] md:text-[18px]"
            >
              {/* Subtle top highlight */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
              
              {/* Subtle moving shine sweep */}
              <div className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-shine-sweep" />
              
              {/* Telegram Paper Plane Icon */}
              <svg 
                className="w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current text-white shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.25)] z-10" 
                viewBox="0 0 24 24"
              >
                <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.313 4.674c.459 0 .661-.21.918-.46l2.204-2.144 4.584 3.385c.845.466 1.454.226 1.665-.783l3.008-14.168c.309-1.238-.472-1.8-1.472-1.345z" />
              </svg>
              
              <span className="tracking-[0.03em] uppercase font-extrabold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.3)] z-10">Canal do Telegram</span>
            </a>
          </div>
        </div>

        {/* Real-time viewer count badge below buttons */}
        <div className="mb-4 flex flex-col items-center">
          <LiveViewerCounter />

          {/* Sorteio Mensal Compact Card */}
          <div className="w-full max-w-md px-4 mt-0.5 mb-2.5">
            <div className="bg-amber-50/95 border border-amber-200/90 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xs text-center flex flex-col items-center select-none">
              <div className="flex items-center justify-center gap-1.5 text-amber-950 font-black text-xs sm:text-sm tracking-wide uppercase">
                <span className="text-base sm:text-lg leading-none" role="img" aria-label="presente">🎁</span>
                <span>TODO MÊS TEM SORTEIO!</span>
              </div>
              <p className="text-[11.5px] min-[390px]:text-xs sm:text-sm text-amber-900/90 font-medium leading-snug sm:leading-relaxed mt-1 max-w-sm mx-auto">
                Além das ofertas, fazemos sorteios mensais para quem participa dos nossos grupos. Entre e acompanhe as regras e o prêmio do mês.
              </p>
            </div>
          </div>
          
          {/* Past Offers Showcase Carousel */}
          <PastOffersCarousel />

          {/* Group Options Overview Section in Native Text & Cards */}
          <div className="w-full mt-2">
            <GroupSelectionSection
              onOpenEletronicos={handleOpenEletronicos}
              onOpenFitness={handleOpenFitness}
              onOpenAutomotivo={handleOpenAutomotivo}
            />
          </div>
        </div>

        {/* 5. Light Gray Panel - Conte Comigo Section */}
        <section className="w-full bg-[#EEEEEE] py-5 md:py-6 text-center border-t border-zinc-200/50">
          <div className="w-full max-w-4xl mx-auto px-4">
            {/* Conte Comigo section */}
            <div className="flex flex-col items-center text-center">
              <h3 className="font-display font-bold text-lg sm:text-2xl text-zinc-900 tracking-tight mb-2.5">
                Conte Comigo Para Te Ajudar Se Tiver Dúvidas
              </h3>
              <img
                src="https://i.postimg.cc/gctQKJFF/Chat-GPT-Image-1-de-ago-de-2026-11-58-25.png"
                alt="Conte Comigo"
                loading="lazy"
                decoding="async"
                className="w-[85%] sm:w-[72.25%] max-w-[354px] mx-auto block rounded-2xl shadow-lg object-contain h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Security & Return Policy Trust Card */}
        <ReturnPolicySecurity />

        {/* Penultimate Section: About Leonardo / How I get promotions */}
        <AboutMe />

      </main>

      {/* Footer with CNPJ, Termos de Uso e Políticas de Privacidade */}
      <footer className="w-full bg-white border-t border-zinc-200 py-6 px-4 mt-auto">
        <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500 font-medium tracking-wide">
          <a 
            href="#termos-de-uso" 
            className="hover:text-amber-600 transition-colors cursor-pointer"
            onClick={(e) => { e.preventDefault(); alert("Termos de Uso em desenvolvimento."); }}
          >
            Termos de Uso
          </a>

          <div className="flex flex-col items-center text-center gap-0.5">
            <span className="font-semibold text-zinc-600">CNPJ: 59.100.225/0001-62</span>
            <span className="text-zinc-400 text-[11px]">Barra Velha - SC</span>
          </div>

          <a 
            href="#politicas-de-privacidade" 
            className="hover:text-amber-600 transition-colors cursor-pointer"
            onClick={(e) => { e.preventDefault(); alert("Políticas de Privacidade em desenvolvimento."); }}
          >
            Políticas de Privacidade
          </a>
        </div>
      </footer>

      {/* Real-time group join notifications (lazy-loaded after initial paint) */}
      <Suspense fallback={null}>
        <GroupNotification />
      </Suspense>

      {/* Floating WhatsApp Help Button - Fixed at bottom-right */}
      <FloatingHelpButton />
    </div>
  );
}
