/*
 * Content for the "Choose the right healthcare service" finder.
 *
 * Wording for `name`, `headline`, `summary`, `listLabel`, `list` and `advice`
 * is taken verbatim from the poster brief. Everything under `find` is
 * contact / "how to get there" information. Each entry carries a `source`
 * so it can be re-checked before publishing (see README.md).
 *
 * `text` is the text colour used on the coloured tile. It is chosen for
 * contrast: dark text on the light green and amber, white elsewhere.
 */
(function () {
  var SURGERY = "https://www.thefryernsurgery.nhs.uk";
  var KNOW = SURGERY + "/clinics-and-services/appointments-tests-referrals/know-who-to-turn-to-for-your-healthcare";

  window.SERVICES = [
    {
      id: "self-care",
      name: "SELF-CARE",
      colour: "#2785C5",
      text: "#ffffff",
      icon: "self-care",
      headline: "Manage it yourself.",
      summary: "For minor illnesses and everyday ailments.",
      listLabel: "Examples:",
      list: [
        "Coughs and colds",
        "Mild sore throats",
        "Minor cuts and bruises",
        "Mild stomach upsets"
      ],
      advice: "Use NHS guidance, rest, fluids and suitable over-the-counter medicines.",
      find: {
        intro: "Where to find NHS guidance",
        items: [
          { label: "NHS Health A-Z", detail: "Guide to conditions, symptoms and treatments", href: "https://www.nhs.uk/conditions/", source: SURGERY + "/" },
          { label: "NHS Medicines A-Z", detail: "How medicines work and possible side effects", href: "https://www.nhs.uk/medicines/", source: SURGERY + "/" },
          { label: "NHS Live Well", detail: "Advice, tips and tools for health and wellbeing", href: "https://www.nhs.uk/live-well/", source: SURGERY + "/" },
          { label: "Check your symptoms on 111 online", href: "https://111.nhs.uk/", source: SURGERY + "/" }
        ]
      }
    },
    {
      id: "pharmacy",
      name: "PHARMACY",
      colour: "#168B65",
      text: "#ffffff",
      icon: "pharmacy",
      headline: "Ask your pharmacist.",
      summary: "For common illnesses, minor ailments and medication advice.",
      listLabel: "Examples:",
      list: [
        "Headaches",
        "Earache",
        "Skin conditions",
        "Allergies",
        "Coughs and colds"
      ],
      advice: "Your community pharmacist can provide advice, recommend medicines and offer Pharmacy First services.",
      find: {
        intro: "How to find a pharmacy",
        items: [
          { label: "Find a pharmacy (NHS)", detail: "Enter a town, city or postcode", href: "https://www.nhs.uk/service-search/pharmacy/find-a-pharmacy", source: "https://www.nhs.uk/service-search/pharmacy/find-a-pharmacy" },
          { label: "How pharmacies can help (NHS)", detail: "Most pharmacies can offer prescription medicine for some conditions without you needing to see a GP or make an appointment. This is called Pharmacy First.", href: "https://www.nhs.uk/nhs-services/pharmacies/how-pharmacies-can-help/", source: "https://www.nhs.uk/nhs-services/pharmacies/how-pharmacies-can-help/" },
          { label: "The Fryern Surgery: Pharmacist", href: KNOW + "/pharmacist/", source: SURGERY + "/" }
        ],
        note: "Check opening times with your chosen pharmacy before you go."
      }
    },
    {
      id: "nhs-111",
      name: "NHS 111",
      colour: "#80A92A",
      text: "#212b32",
      icon: "phone",
      featured: true,
      badge: "Start here if you are unsure",
      headline: "Not sure where to go?",
      summary: "For urgent medical advice when you are unsure which service you need.",
      listLabel: "",
      list: [],
      advice: "Visit 111.nhs.uk or call 111. They can assess your needs and direct you to the appropriate service.",
      find: {
        intro: "Contact NHS 111",
        items: [
          { label: "Call 111", href: "tel:111", kind: "phone", source: SURGERY + "/" },
          { label: "111.nhs.uk", detail: "Get help for your symptoms online", href: "https://111.nhs.uk/", source: SURGERY + "/" },
          { label: "The Fryern Surgery: NHS out of hours services", detail: "When your GP and local pharmacy are closed", href: KNOW + "/nhs-out-of-hours-services/", source: SURGERY + "/" }
        ]
      }
    },
    {
      id: "gp-specialist",
      name: "GP & SPECIALIST SERVICES",
      colour: "#D19A22",
      text: "#212b32",
      icon: "stethoscope",
      headline: "For ongoing health concerns.",
      summary: "For problems requiring assessment, diagnosis, treatment or specialist support.",
      listLabel: "Services include:",
      list: [
        "GP surgery",
        "Dentist",
        "Optician",
        "Mental health services",
        "Sexual health services",
        "Community nurses and physiotherapy"
      ],
      advice: "Contact the relevant service or your GP practice for help.",
      find: {
        intro: "The Fryern Surgery",
        items: [
          { label: "Call the surgery: 02380 273 252", href: "tel:02380273252", kind: "phone", source: SURGERY + "/" },
          { label: "Start your eConsult", detail: "We aim to reply within 2 working days with advice or to arrange an appointment with a clinician. Call reception on 02380 273 252 if you need a same day response.", href: "https://thefryernsurgery.webgp.com/", source: SURGERY + "/" },
          { label: "Appointments", href: SURGERY + "/clinics-and-services/appointments-tests-referrals/appointments-with-the-doctors/", source: SURGERY + "/" },
          { label: "Opening hours", href: SURGERY + "/about-us/contact/opening-hours/", source: SURGERY + "/" },
          { label: "Email the surgery", href: "mailto:hiowicb-hsi.fryernsurgery@nhs.net", source: SURGERY + "/" },
          { label: "Self-referral services", detail: "Services you can contact directly", href: SURGERY + "/clinics-and-services/appointments-tests-referrals/referral-for-further-care/", source: SURGERY + "/" }
        ],
        sites: [
          {
            name: "The Fryern Surgery",
            address: "Oakmount Road, Chandler's Ford, Eastleigh, SO53 2LH",
            phone: "02380 273 252",
            map: "https://www.google.com/maps/search/?api=1&query=The+Fryern+Surgery+Oakmount+Road+Chandler%27s+Ford+SO53+2LH",
            source: SURGERY + "/"
          }
        ],
        more: {
          intro: "Dentist and optician",
          items: [
            { label: "Find a dentist (NHS)", href: "https://www.nhs.uk/service-search/find-a-dentist", source: "https://www.nhs.uk/service-search/find-a-dentist" },
            { label: "Find an NHS sight test (NHS)", href: "https://www.nhs.uk/service-search/find-an-optician", source: "https://www.nhs.uk/service-search/find-an-optician" },
            { label: "The Fryern Surgery: Dentist", href: KNOW + "/dentist-2/", source: SURGERY + "/" },
            { label: "The Fryern Surgery: Optician", href: KNOW + "/optician/", source: SURGERY + "/" }
          ]
        }
      }
    },
    {
      id: "minor-injuries",
      name: "MINOR INJURIES & URGENT TREATMENT",
      colour: "#A54C91",
      text: "#ffffff",
      icon: "first-aid",
      headline: "For injuries needing prompt attention.",
      summary: "For urgent but non-life-threatening injuries and conditions.",
      listLabel: "Examples:",
      list: [
        "Sprains and strains",
        "Suspected minor fractures",
        "Cuts needing treatment",
        "Minor burns",
        "Minor head injuries"
      ],
      advice: "Visit an appropriate Minor Injury Unit or Urgent Treatment Centre. Check services and opening times before attending.",
      find: {
        intro: "How to find a Minor Injury Unit or Urgent Treatment Centre",
        items: [
          { label: "Find urgent and emergency care services (NHS)", href: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/find-urgent-and-emergency-care-services/", source: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/find-urgent-and-emergency-care-services/" },
          { label: "Call 111", detail: "If you need medical attention but it is not a life-threatening situation, NHS 111 can tell you what to do next.", href: "tel:111", kind: "phone", source: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/find-urgent-and-emergency-care-services/" },
          { label: "111 online", href: "https://111.nhs.uk/", source: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/find-urgent-and-emergency-care-services/" },
          { label: "The Fryern Surgery: Hospitals", href: KNOW + "/hospitals/", source: SURGERY + "/" }
        ],
        sites: [
          {
            name: "Practice Plus Group Urgent Treatment Centre, Southampton at Royal South Hants Hospital",
            address: "Level B, Brintons Terrace, Southampton, SO14 0YG",
            phone: "0333 999 7613",
            hours: ["Monday to Friday: 7:30 am to 9:30 pm", "Weekends: 8:00 am to 9:30 pm"],
            // Supplied by the practice, not yet checked against the operator's website (see README).
            map: "https://www.google.com/maps/search/?api=1&query=Royal+South+Hants+Hospital+Brintons+Terrace+Southampton+SO14+0YG"
          }
        ],
        note: "Check services and opening times before attending."
      }
    },
    {
      id: "emergency",
      name: "A&E / 999",
      colour: "#C52C37",
      text: "#ffffff",
      icon: "ambulance",
      headline: "For emergencies.",
      summary: "For serious injuries and potentially life-threatening conditions.",
      listLabel: "Examples:",
      list: [
        "Chest pain",
        "Suspected stroke",
        "Severe breathing difficulties",
        "Serious injuries",
        "Severe bleeding",
        "Unconsciousness"
      ],
      advice: "Attend A&E for serious emergencies. Call 999 immediately if someone's life is at risk.",
      find: {
        intro: "In an emergency",
        items: [
          { label: "Call 999", detail: "Call immediately if someone's life is at risk.", href: "tel:999", kind: "phone", source: "brief" },
          { label: "Find your nearest A&E (NHS)", href: "https://www.nhs.uk/service-search/find-an-accident-and-emergency-service", source: "https://www.nhs.uk/service-search/find-an-accident-and-emergency-service" },
          { label: "The Fryern Surgery: Accident and Emergency", href: KNOW + "/accident-emergency/", source: SURGERY + "/" }
        ],
        sites: [
          {
            name: "Southampton General Hospital: emergency department (A&E)",
            address: "Tremona Road, Southampton, Hampshire, SO16 6YD",
            phone: "023 8077 7222",
            map: "https://www.google.com/maps/search/?api=1&query=Southampton+General+Hospital+Tremona+Road+Southampton+SO16+6YD",
            source: "https://www.uhs.nhs.uk/"
          }
        ],
        tips: [
          "A&E departments are open 24 hours a day, every day.",
          "Do not drive to A&E. Ask someone to drive you or call 999 and ask for an ambulance.",
          "Bring any medicines you take with you."
        ],
        tipsSource: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-go-to-ae/"
      }
    }
  ];

  window.QUICK_LINKS = [
    ["Book an Appointment", SURGERY + "/clinics-and-services/appointments-tests-referrals/appointments-with-the-doctors/"],
    ["Order a Prescription", SURGERY + "/clinics-and-services/services/repeat-prescription-requests/"],
    ["Test Results", SURGERY + "/clinics-and-services/appointments-tests-referrals/tests-investigations/results-of-tests-and-copy-requests/"],
    ["Register with our Practice", SURGERY + "/managing-your-health/registering-with-the-practice/"],
    ["Get Sick/Fit Note", SURGERY + "/clinics-and-services/services/sick-or-fit-note/"],
    ["Self-referral Services", SURGERY + "/clinics-and-services/appointments-tests-referrals/referral-for-further-care/"],
    ["How to use eConsult", SURGERY + "/clinics-and-services/appointments-tests-referrals/appointments-with-the-doctors/how-to-use-econsult/"],
    ["Contact & Location", SURGERY + "/about-us/contact/"],
    ["Update your Details", SURGERY + "/your-record/keep-us-up-to-date/"],
    ["Help & Support", SURGERY + "/help-support/"],
    ["About Us", SURGERY + "/about-us/"],
    ["Have Your Say", SURGERY + "/have-your-say/"]
  ];
})();
