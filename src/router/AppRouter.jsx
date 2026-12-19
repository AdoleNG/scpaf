// src/router/AppRouter.jsx
import React from "react";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";

/* About */
import AboutUs from "../pages/About/AboutUs";
import OurBoard from "../pages/About/OurBoard";
import OurStaff from "../pages/About/OurStaff";
import PressReleases from "../pages/About/PressReleases";
import WhatIsSCD from "../pages/About/WhatIsSCD";

/* Warriors & Caregivers */
import CHWSupport from "../pages/Warriors/CHWSupport";
import Programs from "../pages/Warriors/Programs";
import Clinics from "../pages/Warriors/Clinics";
import Volunteer from "../pages/Warriors/Volunteer";
import WarriorsCaregivers from "../pages/Warriors/WarriorsCaregivers";
import WarriorRegistration from "../pages/Warriors/WarriorRegistration";

/* Sponsors & Supporters */
import BecomeSponsor from "../pages/Sponsors/BecomeSponsor";
import Donate from "../pages/Sponsors/Donate";

/* Partners */
import Partners from "../pages/Partners";


/* Utility */
import Contact from "../pages/Utility/Contact";
import EventsCalendar from "../pages/Utility/EventsCalendar";
import { Blog, BlogArticle, NotFound, OurWork, ResourceArticle, ResourceLibrary, Stories } from "../pages/FoundationPages";

const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "our-work", element: <OurWork /> },
      { path: "resources", element: <ResourceLibrary /> },
      { path: "resources/:slug", element: <ResourceArticle /> },
      { path: "stories", element: <Stories /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogArticle /> },

      // About SCDF
      { path: "about/about-us", element: <AboutUs /> },
      { path: "about/our-board", element: <OurBoard /> },
      { path: "about/our-staff", element: <OurStaff /> },
      { path: "about/press-releases", element: <PressReleases /> },
      { path: "about/what-is-scd", element: <WhatIsSCD /> },

      // Warriors & Caregivers
      { path: "warriors/chw-support", element: <CHWSupport /> },
      { path: "warriors/programs", element: <Programs /> },
      { path: "warriors/resources", element: <ResourceLibrary /> },
      { path: "warriors/resources/:slug", element: <ResourceArticle /> },
      { path: "warriors/clinics", element: <Clinics /> },
      { path: "warriors/volunteer", element: <Volunteer /> },
      { path: "warriors/warriors-caregivers", element: <WarriorsCaregivers /> },
      { path: "warriors/register", element: <WarriorRegistration /> },

      /* Partners */
      { path: "partners", element: <Partners /> }, // ✅ CORRECT

      // Sponsors & Supporters
      { path: "sponsors/become-a-sponsor", element: <BecomeSponsor /> },
      { path: "sponsors/donate", element: <Donate /> },

      // Utility
      { path: "contact", element: <Contact /> },
      { path: "events", element: <EventsCalendar /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;
