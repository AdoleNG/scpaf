export const foundation = {
  phone: "+234 803 970 8233",
  tel: "tel:+2348039708233",
  whatsapp: "https://wa.me/2348168537721",
  whatsappDisplay: "+234 816 853 7721",
  email: "Contact@stopsicklecelldisease.org",
  mailto: "mailto:Contact@stopsicklecelldisease.org",
  facebook: "https://www.facebook.com/profile.php?id=61593812712846",
  fundraiser: "https://www.globalgiving.org/fundraisers/88992/",
  registered: "Suite 20, Hassan Sadiq Plaza, Keffi, Nasarawa State, Nigeria",
  field: "Suite C1–C3, D4, Uwuhe Aber Mall, George Akume Way, Makurdi, Benue State, Nigeria",
};

export const displacementSources = [
  ["IOM: North Central and North West displacement assessment", "https://dtm.iom.int/datasets/nigeria-north-central-and-north-west-zones-site-assessment-round-19"],
  ["Benue State: humanitarian health outreach", "https://mio.benuestate.gov.ng/news/benue-unicef-humanitarian-health-outreach-reaches-thousands-in-idp-camps-and-host-communities"],
  ["Federal Ministry of Information: displacement in Nasarawa", "https://fmino.gov.ng/nema-distributes-relief-materials-to-over-300-displaced-households-in-nasarawa-state/"],
];

export const posts = [{
  slug: "nigeria-sickle-cell-blood-care",
  title: "Nigeria takes a step toward a more reliable blood supply",
  date: "2026-12-19",
  summary: "A federal plan could improve access to transfusions for people living with sickle cell disease. Here’s what was announced and what still needs to happen.",
  sections: [
    ["What was announced?", "On December 18, 2026, Nigeria’s Federal Ministry of Health and Social Welfare announced a proposal to use savings from the Basic Health Care Provision Fund to improve how donated blood is processed. Separating blood into components, such as red blood cells and platelets, lets health teams use the component a patient needs. The ministry cited shortages as a barrier to regular transfusions in hospitals providing sickle cell services."],
    ["What still has to happen?", "The National Blood Service Agency and other institutions are expected to develop a funding framework for consideration in the first quarter of 2027. The ₦40.76 billion approved at the same meeting was for broader health spending, not a dedicated sickle cell allocation. The announcement did not specify which facilities would benefit or when patients would see expanded services."],
    ["Why this matters in Benue and Nasarawa", "Blood availability is one part of getting care. Families also need a way to reach a facility, follow up after a referral, and stay connected to routine care. SCPAF is supporting a planned January 2027 needs assessment in selected displacement camps in Benue to learn which barriers families and health workers face."],
  ],
  sources: [["Federal Ministry of Health and Social Welfare announcement, December 18, 2026", "https://health.gov.ng/fg-moves-to-strengthen-sickle-cell-care-through-bhcpf-savings-approves-%E2%82%A640-76bn-for-q4-2026/"]],
}];

export const resourceGroups = [
  { id: "public", label: "General public", items: [
    ["Sickle cell disease: the basics", "World Health Organization", "Learn what sickle cell disease is, how it is inherited, and why early care matters.", "https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease"],
    ["Sickle cell facts in Pidgin and Yoruba", "Sickle Cell Foundation Nigeria", "Find multilingual explainers to share with family and friends.", "https://sicklecellfoundation.com/information-communication-education"],
  ] },
  { id: "caregivers", label: "Caregivers", items: [
    ["Support for children, teens and caregivers", "Sickle Cell Foundation Nigeria", "Find age-specific information and ways to reach patient support.", "https://sicklecellfoundation.com/patient-support"],
    ["Steps to Better Health", "U.S. Centers for Disease Control and Prevention", "Use the educational materials to prepare questions for your care team. Service details may not apply in Nigeria.", "https://www.cdc.gov/sickle-cell/toolkit/index.html"],
  ] },
  { id: "warriors", label: "People living with sickle cell", items: [
    ["Find a sickle cell care centre in Nigeria", "Sickle Cell Foundation Nigeria", "Search by location, then call the centre directly to confirm services and hours.", "https://sicklecellfoundation.com/networking-nigeria-for-sickle-cell-disorder-care"],
    ["Connect with patient support", "Sickle Cell Foundation Nigeria", "Explore support information for people living with sickle cell disease.", "https://sicklecellfoundation.com/patient-support"],
  ] },
  { id: "donors", label: "Donors and partners", items: [
    ["Understand the displacement context", "International Organization for Migration", "Explore an assessment covering Benue, Nasarawa and other states. The data describe displacement, not sickle cell prevalence.", displacementSources[0][1]],
    ["Nigeria’s national sickle cell guideline", "Federal Ministry of Health and Social Welfare", "Find the national guidance for health professionals and programme planners on the policy listing.", "https://health.gov.ng/public-health-policies/"],
    ["Support SCPAF’s current fundraiser", "SCPAF · GlobalGiving", "Visit our Donate page to find the current fundraiser and giving options.", "/sponsors/donate"],
  ] },
];
