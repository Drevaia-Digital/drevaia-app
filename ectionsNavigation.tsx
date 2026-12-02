warning: in the working copy of 'src/sections/Navigation.tsx', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/src/sections/Navigation.tsx b/src/sections/Navigation.tsx[m
[1mindex 2cceb3bd..1a6147f6 100644[m
[1m--- a/src/sections/Navigation.tsx[m
[1m+++ b/src/sections/Navigation.tsx[m
[36m@@ -1,290 +1,699 @@[m
[31m-import { translations } from "../i18n/translations";[m
[32m+[m[32mimport { translations } from "@/i18n";[m
[32m+[m[32mimport type { Language } from "@/i18n";[m
[32m+[m
 import { useState, useEffect } from "react";[m
 import { useNavigate } from "react-router-dom";[m
[32m+[m
 import { Menu, X } from "lucide-react";[m
[32m+[m
 import { useLanguage } from "@/context/LanguageContext";[m
[32m+[m
 import { motion } from "framer-motion";[m
[31m-import { DrevaiaButton } from '@/components/ui/DrevaiaButton';[m
[32m+[m
[32m+[m[32mimport { DrevaiaButton } from "@/components/ui/DrevaiaButton";[m
 [m
 export function Navigation() {[m
[31m-  const { language, setLanguage } = useLanguage();[m
[31m-  const t = translations[language];[m
 [m
[31m-  const [open, setOpen] = useState(false);[m
[31m-  const [isMobile, setIsMobile] = useState(false);[m
[32m+[m[32m  const {[m
[32m+[m[32m    language,[m
[32m+[m[32m    setLanguage,[m
[32m+[m[32m  } = useLanguage();[m
[32m+[m
[32m+[m[32m  const t =[m
[32m+[m[32m    translations[language];[m
[32m+[m
[32m+[m[32m  const [open, setOpen] =[m
[32m+[m[32m    useState(false);[m
 [m
[31m-  const navigate = useNavigate();[m
[32m+[m[32m  const [isMobile, setIsMobile] =[m
[32m+[m[32m    useState(false);[m
[32m+[m
[32m+[m[32m  const navigate =[m
[32m+[m[32m    useNavigate();[m
 [m
   useEffect(() => {[m
[31m-    const resize = () => setIsMobile(window.innerWidth < 1024);[m
[32m+[m
[32m+[m[32m    const resize = () =>[m
[32m+[m[32m      setIsMobile([m
[32m+[m[32m        window.innerWidth < 1024,[m
[32m+[m[32m      );[m
[32m+[m
     resize();[m
[31m-    window.addEventListener("resize", resize);[m
[31m-    return () => window.removeEventListener("resize", resize);[m
[32m+[m
[32m+[m[32m    window.addEventListener([m
[32m+[m[32m      "resize",[m
[32m+[m[32m      resize,[m
[32m+[m[32m    );[m
[32m+[m
[32m+[m[32m    return () =>[m
[32m+[m[32m      window.removeEventListener([m
[32m+[m[32m        "resize",[m
[32m+[m[32m        resize,[m
[32m+[m[32m      );[m
[32m+[m
   }, []);[m
 [m
   const go = (path: string) => {[m
[31m-  navigate(path);[m
[31m-  window.scrollTo({[m
[31m-    top: 0,[m
[31m-    behavior: "auto"[m
[31m-  });[m
[31m-  setOpen(false);[m
[31m-};[m
 [m
[31m-const goToSection = (id: string) => {[m
[31m-  const el = document.getElementById(id);[m
[32m+[m[32m    navigate(path);[m
 [m
[31m-  if (el) {[m
[31m-    el.scrollIntoView({[m
[32m+[m[32m    window.scrollTo({[m
[32m+[m[32m      top: 0,[m
       behavior: "auto",[m
[31m-      block: "start"[m
     });[m
[31m-  }[m
 [m
[31m-  setOpen(false);[m
[31m-};[m
[32m+[m[32m    setOpen(false);[m
[32m+[m[32m  };[m
 [m
[31m-  const item = `[m
[31m-  text-sm[m
[31m-  tracking-[0.14em][m
[32m+[m[32m  const goToSection = (id: string) => {[m
[32m+[m[32m  const homePath = `/${language}`;[m
 [m
[31m-  text-white/70[m
[31m-  hover:text-white[m
[32m+[m[32m  // Si ya estamos en Home, hacer scroll directamente.[m
[32m+[m[32m  if (window.location.pathname === homePath) {[m
[32m+[m[32m    const el = document.getElementById(id);[m
 [m
[31m-  transition-all[m
[31m-  duration-300[m
[32m+[m[32m    if (el) {[m
[32m+[m[32m      el.scrollIntoView({[m
[32m+[m[32m        behavior: "smooth",[m
[32m+[m[32m        block: "start",[m
[32m+[m[32m      });[m
[32m+[m[32m    }[m
 [m
[31m-  relative[m
[32m+[m[32m    setOpen(false);[m
[32m+[m[32m    return;[m
[32m+[m[32m  }[m
 [m
[31m-  after:absolute[m
[31m-  after:left-0[m
[31m-  after:-bottom-1[m
[32m+[m[32m  // Si estamos en otra sección del sitio,[m
[32m+[m[32m  // volver primero al Home en el idioma actual.[m
[32m+[m[32m  navigate(`${homePath}#${id}`);[m
 [m
[31m-  after:h-px[m
[31m-  after:w-0[m
[32m+[m[32m  setOpen(false);[m
[32m+[m[32m};[m
 [m
[31m-  after:bg-primary[m
[31m-  after:transition-all[m
[31m-  after:duration-300[m
[32m+[m[32m  const item = `[m
[32m+[m[32m    text-sm[m
[32m+[m[32m    tracking-[0.14em][m
[32m+[m[32m    text-white/70[m
[32m+[m[32m    hover:text-white[m
[32m+[m[32m    transition-all[m
[32m+[m[32m    duration-300[m
[32m+[m[32m    relative[m
[32m+[m[32m    after:absolute[m
[32m+[m[32m    after:left-0[m
[32m+[m[32m    after:-bottom-1[m
[32m+[m[32m    after:h-px[m
[32m+[m[32m    after:w-0[m
[32m+[m[32m    after:bg-primary[m
[32m+[m[32m    after:transition-all[m
[32m+[m[32m    after:duration-300[m
[32m+[m[32m    hover:after:w-full[m
[32m+[m[32m  `;[m
[32m+[m
[32m+[m[32m  const navigationLabels: Record<[m
[32m+[m[32m    Language,[m
[32m+[m[32m    {[m
[32m+[m[32m      home: string;[m
[32m+[m[32m      blog: string;[m
[32m+[m[32m      daily: string;[m
[32m+[m[32m      stats: string;[m
[32m+[m[32m      testimonials: string;[m
[32m+[m[32m      portal: string;[m
[32m+[m[32m      start: string;[m
[32m+[m[32m      menu: string;[m
[32m+[m[32m    }[m
[32m+[m[32m  > = {[m
[32m+[m
[32m+[m[32m    es: {[m
[32m+[m[32m      home: "Inicio",[m
[32m+[m[32m      blog: "Blog",[m
[32m+[m[32m      daily: "Palabra del día",[m
[32m+[m[32m      stats: "Contador",[m
[32m+[m[32m      testimonials: "Testimonios",[m
[32m+[m[32m      portal: "Portal",[m
[32m+[m[32m      start: "Empezar",[m
[32m+[m[32m      menu: "MENÚ",[m
[32m+[m[32m    },[m
[32m+[m
[32m+[m[32m    en: {[m
[32m+[m[32m      home: "Home",[m
[32m+[m[32m      blog: "Blog",[m
[32m+[m[32m      daily: "Word of the day",[m
[32m+[m[32m      stats: "Counter",[m
[32m+[m[32m      testimonials: "Testimonials",[m
[32m+[m[32m      portal: "Portal",[m
[32m+[m[32m      start: "Get started",[m
[32m+[m[32m      menu: "MENU",[m
[32m+[m[32m    },[m
[32m+[m
[32m+[m[32m    fr: {[m
[32m+[m[32m      home: "Accueil",[m
[32m+[m[32m      blog: "Blog",[m
[32m+[m[32m      daily: "Mot du jour",[m
[32m+[m[32m      stats: "Compteur",[m
[32m+[m[32m      testimonials: "Témoignages",[m
[32m+[m[32m      portal: "Portail",[m
[32m+[m[32m      start: "Commencer",[m
[32m+[m[32m      menu: "MENU",[m
[32m+[m[32m    },[m
[32m+[m
[32m+[m[32m    pt: {[m
[32m+[m[32m      home: "Início",[m
[32m+[m[32m      blog: "Blog",[m
[32m+[m[32m      daily: "Palavra do dia",[m
[32m+[m[32m      stats: "Contador",[m
[32m+[m[32m      testimonials: "Depoimentos",[m
[32m+[m[32m      portal: "Portal",[m
[32m+[m[32m      start: "Começar",[m
[32m+[m[32m      menu: "MENU",[m
[32m+[m[32m    },[m
[32m+[m
[32m+[m[32m  };[m
[32m+[m
[32m+[m[32m  const nav =[m
[32m+[m[32m    navigationLabels[language];[m
[32m+[m
[32m+[m[32m  const changeLanguage = ([m
[32m+[m[32m  lang: Language,[m
[32m+[m[32m) => {[m
[32m+[m[32m  const currentPath =[m
[32m+[m[32m    window.location.pathname;[m
[32m+[m
[32m+[m[32m  const languagePrefix =[m
[32m+[m[32m    /^\/(es|en|fr|pt)(?=\/|$)/;[m
[32m+[m
[32m+[m[32m  const nextPath =[m
[32m+[m[32m    languagePrefix.test(currentPath)[m
[32m+[m[32m      ? currentPath.replace([m
[32m+[m[32m          languagePrefix,[m
[32m+[m[32m          `/${lang}`,[m
[32m+[m[32m        )[m
[32m+[m[32m      : `/${lang}${currentPath === "/" ? "" : currentPath}`;[m
[32m+[m
[32m+[m[32m  setLanguage(lang);[m
[32m+[m
[32m+[m[32m  navigate([m
[32m+[m[32m    `${nextPath}${window.location.hash}`,[m
[32m+[m[32m  );[m
 [m
[31m-  hover:after:w-full[m
[31m-`;[m
[32m+[m[32m  setOpen(false);[m
[32m+[m[32m};[m
 [m
   return ([m
     <>[m
       {/* NAVBAR */}[m
[31m-      <nav[m
[31m-  className="[m
[31m-    fixed[m
[31m-    top-0[m
[31m-    left-0[m
[31m-    right-0[m
[31m-    z-[9999][m
[31m-[m
[31m-    border-b[m
[31m-    border-white/[0.06][m
[31m-[m
[31m-    bg-black/30[m
[31m-    backdrop-blur-3xl[m
[31m-[m
[31m-    supports-[backdrop-filter]:bg-black/20[m
 [m
[31m-    transition-all[m
[31m-    duration-500[m
[31m-[m
[31m-    drevaia-transition[m
[31m-  "[m
[31m->[m
[32m+[m[32m      <nav[m
[32m+[m[32m        className="[m
[32m+[m[32m          fixed[m
[32m+[m[32m          top-0[m
[32m+[m[32m          left-0[m
[32m+[m[32m          right-0[m
[32m+[m[32m          z-[9999][m
[32m+[m[32m          border-b[m
[32m+[m[32m          border-white/[0.06][m
[32m+[m[32m          bg-black/30[m
[32m+[m[32m          backdrop-blur-3xl[m
[32m+[m[32m          supports-[backdrop-filter]:bg-black/20[m
[32m+[m[32m          transition-all[m
[32m+[m[32m          duration-500[m
[32m+[m[32m          drevaia-transition[m
[32m+[m[32m        "[m
[32m+[m[32m      >[m
 [m
         <div[m
[31m-  className="[m
[31m-    mx-auto[m
[31m-    flex[m
[31m-    h-20[m
[31m-    max-w-7xl[m
[31m-    items-center[m
[31m-    justify-between[m
[31m-    px-6[m
[31m-    lg:px-10[m
[31m-  "[m
[31m->[m
[32m+[m[32m          className="[m
[32m+[m[32m            mx-auto[m
[32m+[m[32m            flex[m
[32m+[m[32m            h-20[m
[32m+[m[32m            max-w-7xl[m
[32m+[m[32m            items-center[m
[32m+[m[32m            justify-between[m
[32m+[m[32m            px-6[m
[32m+[m[32m            lg:px-10[m
[32m+[m[32m          "[m
[32m+[m[32m        >[m
 [m
           {/* LEFT */}[m
[31m-          <div className="flex items-center gap-6">[m
[32m+[m
[32m+[m[32m          <div[m
[32m+[m[32m            className="[m
[32m+[m[32m              flex[m
[32m+[m[32m              items-center[m
[32m+[m[32m              gap-6[m
[32m+[m[32m            "[m
[32m+[m[32m          >[m
 [m
             {/* MOBILE */}[m
[32m+[m
             {isMobile && ([m
[32m+[m
               <button[m
[31m-                onClick={() => setOpen(!open)}[m
[31m-                className="text-white flex flex-col items-center leading-none"[m
[32m+[m[32m                onClick={() =>[m
[32m+[m[32m                  setOpen(!open)[m
[32m+[m[32m                }[m
[32m+[m[32m                className="[m
[32m+[m[32m                  text-white[m
[32m+[m[32m                  flex[m
[32m+[m[32m                  flex-col[m
[32m+[m[32m                  items-center[m
[32m+[m[32m                  leading-none[m
[32m+[m[32m                "[m
[32m+[m[32m                aria-label={nav.menu}[m
               >[m
[31m-                {open ? <X size={22} /> : <Menu size={22} />}[m
 [m
[31m-                <span className="text-[10px] mt-1 tracking-[0.22em] text-white/60">[m
[31m-                  MENU[m
[32m+[m[32m                {open ? ([m
[32m+[m[32m                  <X size={22} />[m
[32m+[m[32m                ) : ([m
[32m+[m[32m                  <Menu size={22} />[m
[32m+[m[32m                )}[m
[32m+[m
[32m+[m[32m                <span[m
[32m+[m[32m                  className="[m
[32m+[m[32m                    text-[10px][m
[32m+[m[32m                    mt-1[m
[32m+[m[32m                    tracking-[0.22em][m
[32m+[m[32m                    text-white/60[m
[32m+[m[32m                  "[m
[32m+[m[32m                >[m
[32m+[m[32m                  {nav.menu}[m
                 </span>[m
[32m+[m
               </button>[m
[32m+[m
             )}[m
 [m
             {/* LOGO */}[m
[32m+[m
             <button[m
[31m-  onClick={() => go(`/${language}`)}[m
[31m-  className="flex items-center gap-3"[m
[31m->[m
[31m-  <img[m
[31m-    src="/assets/logo/logo-icon-azul.png"[m
[31m-    alt="Drevaia Digital"[m
[31m-    className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(59,130,246,.35)]"[m
[31m-  />[m
[31m-[m
[31m-  <span className="text-white text-lg font-semibold tracking-[0.28em]">[m
[31m-    DREVAIA[m
[31m-  </span>[m
[31m-</button>[m
[32m+[m[32m              onClick={() =>[m
[32m+[m[32m                go(`/${language}`)[m
[32m+[m[32m              }[m
[32m+[m[32m              className="[m
[32m+[m[32m                flex[m
[32m+[m[32m                items-center[m
[32m+[m[32m                gap-3[m
[32m+[m[32m              "[m
[32m+[m[32m              aria-label="Drevaia"[m
[32m+[m[32m            >[m
[32m+[m
[32m+[m[32m              <img[m
[32m+[m[32m                src="/assets/logo/logo-icon-azul.png"[m
[32m+[m[32m                alt="Drevaia Digital"[m
[32m+[m[32m                className="[m
[32m+[m[32m                  w-10[m
[32m+[m[32m                  h-10[m
[32m+[m[32m                  object-contain[m
[32m+[m[32m                  drop-shadow-[0_0_10px_rgba(59,130,246,.35)][m
[32m+[m[32m                "[m
[32m+[m[32m              />[m
[32m+[m
[32m+[m[32m              <span[m
[32m+[m[32m                className="[m
[32m+[m[32m                  text-white[m
[32m+[m[32m                  text-lg[m
[32m+[m[32m                  font-semibold[m
[32m+[m[32m                  tracking-[0.28em][m
[32m+[m[32m                "[m
[32m+[m[32m              >[m
[32m+[m[32m                DREVAIA[m
[32m+[m[32m              </span>[m
[32m+[m
[32m+[m[32m            </button>[m
 [m
             {/* DESKTOP MENU */}[m
[32m+[m
             {!isMobile && ([m
[31m-              <div className="flex items-center gap-6 ml-4">[m
 [m
[31m-                <button onClick={() => go(`/${language}`)} className={item}>[m
[31m-                  {language === "es" ? "Inicio" : "Home"}[m
[31m-                </button>[m
[32m+[m[32m              <div[m
[32m+[m[32m                className="[m
[32m+[m[32m                  flex[m
[32m+[m[32m                  items-center[m
[32m+[m[32m                  gap-6[m
[32m+[m[32m                  ml-4[m
[32m+[m[32m                "[m
[32m+[m[32m              >[m
 [m
[31m-                <button onClick={() => go(`/${language}/library`)} className={item}>[m
[31m-                  {t.nav.library}[m
[32m+[m[32m                <button[m
[32m+[m[32m                  onClick={() =>[m
[32m+[m[32m                    go(`/${language}`)[m
[32m+[m[32m                  }[m
[32m+[m[32m                  className={item}[m
[32m+[m[32m                >[m
[32m+[m[32m                  {nav.home}[m
                 </button>[m
 [m
[31m-                <button onClick={() => go(`/${language}/blog`)} className={item}>[m
[31m-                  Blog[m
[32m+[m[32m                <button[m
[32m+[m[32m                  onClick={() =>[m
[32m+[m[32m                    go([m
[32m+[m[32m                      `/${language}/library`,[m
[32m+[m[32m                    )[m
[32m+[m[32m                  }[m
[32m+[m[32m                  className={item}[m
[32m+[m[32m                >[m
[32m+[m[32m                  {t.nav.ebooks}[m
                 </button>[m
 [m
[31m-                <button onClick={() => goToSection("daily")} className={item}>[m
[31m-  Palabra del día[m
[32m+[m[32m<button[m
[32m+[m[32m  onClick={() =>[m
[32m+[m[32m    go([m
[32m+[m[32m      `/${language}/studio`,[m
[32m+[m[32m    )[m
[32m+[m[32m  }[m
[32m+[m[32m  className={item}[m
[32m+[m[32m>[m
[32m+[m[32m  AI Studio[m
 </button>[m
 [m
[31m-                <button onClick={() => goToSection("stats")} className={item}>[m
[31m-  Contador[m
[31m-</button>[m
[32m+[m[32m                <button[m
[32m+[m[32m                  onClick={() =>[m
[32m+[m[32m                    go([m
[32m+[m[32m                      `/${language}/blog`,[m
[32m+[m[32m                    )[m
[32m+[m[32m                  }[m
[32m+