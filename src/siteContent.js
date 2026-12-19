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
  { id: "public", label: "General public", intro: "Plain-language guides to understanding sickle cell disease and supporting people affected by it." },
  { id: "caregivers", label: "Caregivers", intro: "Practical articles for families and people caring for someone living with sickle cell disease." },
  { id: "warriors", label: "People living with sickle cell", intro: "Practical articles on living with sickle cell disease, including seasonal topics when available." },
  { id: "donors", label: "Donors and partners", intro: "Updates and lessons from SCPAF’s work with families and communities." },
];

// These are original SCPAF resource articles adapted from selected donor reports.
// The author credit is separate from clinical references. Do not infer report URLs.
const author = "Elizabeth Elachi";
const date = "2026-12-19";
const cdcFever = ["CDC: fever and sickle cell disease", "https://www.cdc.gov/sickle-cell/complications/fever.html"];
const cdcChest = ["CDC: acute chest syndrome", "https://www.cdc.gov/sickle-cell/complications/acute-chest-syndrome.html"];
const whoSCD = ["WHO: sickle cell disease care for children and adolescents", "https://www.who.int/publications/i/item/9789240122666"];

export const resourceArticles = [
  {
    slug: "everyday-nutrition-for-children",
    audiences: ["caregivers"],
    publishedDate: date,
    title: "Everyday meals for children with sickle cell disease",
    summary: "Start with affordable foods your child already eats. Aim for variety over time and ask the care team for help if your child is struggling to eat or grow.",
    sections: [
      ["Build on a familiar staple", "Pair rice, yam or millet with beans, egg or fish when available. Add a fruit or vegetable you can prepare safely. Rice and beans with greens is one option, not a required diet."],
      ["Ask about growth at follow-up", "Tell the care team if your child is eating less over time, losing weight, or not growing as expected. If food is hard to find or afford, ask whether nutrition support is available locally."],
      ["Check before using supplements", "A balanced diet supports growth, but no individual food takes the place of prescribed treatment. Check with your child’s care team before starting vitamins, iron or herbal remedies."],
    ],
    source: { title: "Help Us to Improve Nutrition for Sickle Cell Child", author },
    references: [
      ["WHO: healthy diet, keys to eating well", "https://www.who.int/news-room/questions-and-answers/item/healthy-diet-keys-to-eating-well"],
      ["WHO: sickle cell disease", "https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease"],
    ],
  },
  {
    slug: "safe-water-and-hydration",
    audiences: ["warriors", "caregivers"],
    publishedDate: date,
    title: "Safe water and hydration with sickle cell disease",
    summary: "Dehydration can trigger a pain crisis. Make safe water easier to reach at home, at school and when travelling.",
    urgent: "Contact a health professional urgently if vomiting or diarrhoea makes it hard to drink or keep fluids down. If a child with sickle cell disease has a fever, chest pain or trouble breathing, go to hospital without delay. Don’t wait to see if extra water helps.",
    sections: [
      ["Make water easy to reach", "Keep a clean bottle handy for school, travel or hot days. For children old enough to drink water, offer it regularly. Ask the care team what drinking routine suits your child’s age and health."],
      ["Use safe water and keep it covered", "If your usual supply may be unsafe, use unopened bottled water or follow local public health guidance on treating water. Keep treated water in a clean, covered container and pour it rather than dipping cups into it. Boiling doesn’t make chemically contaminated water safe; use a different source."],
    ],
    source: { title: "Help Us to Provide Safe Water and Prevent Dehydration-Triggered Crises", author },
    references: [
      ["CDC: prevention and treatment of sickle cell disease", "https://www.cdc.gov/sickle-cell/about/prevention-and-treatment.html"],
      ["CDC: access to safe water in an emergency", "https://www.cdc.gov/water-emergency/about/"],
      ["CDC: storing water safely", "https://www.cdc.gov/global-water-sanitation-hygiene/about/about-safe-water-storage.html"],
      cdcFever,
      cdcChest,
    ],
  },
  {
    slug: "meningitis-warning-signs",
    audiences: ["caregivers", "public"],
    publishedDate: date,
    title: "Meningitis and sickle cell disease: warning signs",
    summary: "Bacterial meningitis can become life-threatening quickly. Children with sickle cell disease are particularly vulnerable to serious infections.",
    urgent: "Get emergency care immediately if you suspect meningitis. For a child with sickle cell disease, fever needs urgent medical assessment even if there is no rash or stiff neck. Tell the care team the child has sickle cell disease.",
    sections: [
      ["Know what to look for", "Meningitis affects the tissues around the brain and spinal cord. Warning signs can include fever, severe headache, stiff neck, vomiting, unusual sleepiness or confusion. Babies may feed poorly, be unusually irritable, be hard to wake, or develop a bulging soft spot. Not every child has every sign."],
      ["Take the immunisation record to the clinic", "Nigeria’s routine childhood schedule includes pneumococcal conjugate vaccination. Ask your child’s clinic to review their record and advise on missed or additional vaccines. Vaccines reduce the risk of some infections, but do not rule out meningitis."],
    ],
    source: { title: "Protect Sickle Cell Kids from Meningitis", author },
    references: [
      ["WHO: meningitis", "https://www.who.int/news-room/fact-sheets/detail/meningitis"],
      ["Nigeria’s national sickle cell guideline: vaccination table", "https://health.gov.ng/wp-content/uploads/2026/11/National-Guideline-for-the-Control-and-Management-of-Sickle-Cell-Disease-2nd-Edition.pdf#page=62"],
      cdcFever,
    ],
  },
  {
    slug: "sepsis-when-to-get-help",
    audiences: ["caregivers", "public"],
    publishedDate: date,
    title: "Sepsis and sickle cell disease: when an infection is an emergency",
    summary: "Sepsis happens when the body’s response to an infection damages its own organs. It needs immediate treatment.",
    urgent: "Go to the nearest emergency department or hospital immediately if you suspect sepsis or a child with sickle cell disease develops a fever. Don’t wait for all the signs to appear.",
    sections: [
      ["Watch for sudden changes", "Fast or difficult breathing, unusual sleepiness, confusion, clammy skin, or much less urine than usual can signal serious illness. Poor feeding or difficulty waking can also be warning signs, especially in very young children."],
      ["Tell the team what happened", "Tell the hospital team the child has sickle cell disease, when the symptoms started and which medicines have already been given. Take the medicine list or clinic record if it is at hand, but don’t delay leaving to look for it."],
    ],
    source: { title: "Keep Sickle Cell Kids from Sepsis", author },
    references: [["WHO: sepsis", "https://www.who.int/news-room/fact-sheets/detail/sepsis"], cdcFever],
  },
  {
    slug: "getting-back-on-track-with-medicines",
    audiences: ["warriors", "caregivers"],
    publishedDate: date,
    title: "Getting back on track with daily sickle cell medicines",
    summary: "A move, a missed refill or a clinic closure can interrupt treatment. Your clinic or pharmacist can help you work out how to resume prescribed medicines safely.",
    urgent: "If someone with sickle cell disease develops fever, chest pain or trouble breathing, seek urgent hospital care. Don’t wait until the prescription is refilled.",
    sections: [
      ["If the supply runs out", "Contact the prescribing clinic or a pharmacist promptly. Share the medicine name, the last dose taken and what interrupted treatment. Bring the packet, a prescription or a clear photo if you have one. Ask how to restart safely and whether follow-up or monitoring is needed."],
      ["Make a plan before the next refill", "Write down the refill date, medicine names and clinic contact details. Ask your clinic what to do if stock runs out or you have to move. Don’t use another person’s medicine or take extra doses to make up for missed ones unless your care team specifically tells you to."],
    ],
    source: { title: "Help Us to Restore Lifesaving Daily Medication for Sickle Cell Children", author },
    references: [whoSCD, ["MedlinePlus: hydroxyurea", "https://medlineplus.gov/druginfo/meds/a682004.html"], cdcFever, cdcChest],
  },
  {
    slug: "acute-chest-syndrome-warning-signs",
    audiences: ["warriors", "caregivers"],
    publishedDate: date,
    title: "Cough, fever or chest pain? Know about acute chest syndrome",
    summary: "Acute chest syndrome is a serious lung complication of sickle cell disease. It can look like pneumonia and can’t be safely ruled out at home.",
    urgent: "If someone with sickle cell disease develops fever, chest pain or difficulty breathing, seek urgent hospital care. Tell the hospital team they have sickle cell disease and when the symptoms began.",
    sections: [
      ["Recognise the warning signs", "Fever, cough, chest pain and fast or difficult breathing can be warning signs. An infection can trigger acute chest syndrome, but not every episode is caused by an infection and not everyone has all the signs."],
      ["Make a plan before symptoms start", "Keep the clinic phone number and the location of the nearest hospital handy. Ask the care team to review recommended vaccinations and any prescribed measures to prevent infections."],
    ],
    source: { title: "Help Us to Protect Sickle Cell Children From Deadly Infections and Acute Chest Syndrome", author },
    references: [cdcChest, cdcFever, whoSCD],
  },
];
